// Vercel 서버 함수: 페이지 대신 Claude API를 불러주는 곳
// API 키는 이 파일에 직접 쓰지 말고 Vercel 환경변수(ANTHROPIC_API_KEY)에 넣으세요.

const MODEL = process.env.CLAUDE_MODEL || "claude-haiku-5-5";
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || ""; // 예: https://lab-type-test.vercel.app
const LIMIT = Number(process.env.RATE_LIMIT || 30); // IP 하나당 10분에 최대 요청 수
const WINDOW = 10 * 60 * 1000;

const TYPES = {
  owl: "새벽 실험실 올빼미형 - 한번 꽂히면 끝까지 몰입하고, 직접 해보며 배우는 타입",
  collector: "논문 수집가형 - 모르면 논문부터 찾고, 근거와 배경지식을 쌓는 타입",
  presenter: "랩미팅 발표 장인형 - 결과를 정리하고 전달하며, 일정과 우선순위를 조율하는 타입",
  crafter: "조용한 데이터 장인형 - 꼼꼼한 기록과 정확성, 재현성을 중시하는 타입",
  rocket: "아이디어 폭주기관차형 - 새 방향을 떠올리고 빠르게 시도하는 타입",
  mood: "랩실 분위기메이커형 - 사람과 협업에서 에너지를 얻고 함께 문제를 푸는 타입",
};
const KEYS = Object.keys(TYPES);

// 서버리스 인스턴스마다 따로 세는 간단한 제한이에요. 완벽하진 않으니
// Claude Console에서 월 사용 한도(spend limit)도 꼭 걸어두세요.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > LIMIT;
}

const clip = (v, n) => String(v ?? "").slice(0, n);

async function claude(prompt, maxTokens) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!r.ok) throw new Error("claude " + r.status + " " + (await r.text()).slice(0, 200));
  const data = await r.json();
  return (data.content || []).filter((c) => c.type === "text").map((c) => c.text).join("").trim();
}

function reactPrompt(q, a) {
  return (
    "너는 한국 대학 연구실의 다정하고 유쾌한 가상의 박사과정 선배 '하선배'야. 지금 학부연구생 성향 테스트 대화를 진행 중이야.\n\n" +
    "상황: " + q + "\n학생의 답: " + a + "\n\n" +
    "학생의 답에 구체적으로 반응하는 말을 한두 문장(70자 이내)으로, 친근한 존댓말로 써. " +
    "질문은 하지 마(다음 질문은 따로 나와). 평가, 진단, 진로 조언은 하지 말고 공감이나 가벼운 농담만. " +
    "답이 상황과 상관없거나 부적절하면 웃으며 가볍게 넘겨. 이모지와 따옴표 없이 반응 문장만 출력해."
  );
}

function resultPrompt(answers) {
  return (
    "학부연구생 성향 테스트의 결과를 정해줘. 재미용 테스트야.\n\n유형 목록:\n" +
    KEYS.map((k) => k + ": " + TYPES[k]).join("\n") +
    "\n\n대화:\n" +
    answers.map((x, n) => n + 1 + ". 상황: " + x.q + "\n   답: " + x.a).join("\n") +
    "\n\n규칙:\n- 학생의 답을 근거로 각 유형 점수를 0~100으로 매기되 합계가 100이 되게 해. 가장 높은 유형이 type.\n" +
    "- highlights: 학생 답에서 실제로 드러난 모습을 친근한 존댓말 문장 3개로(각 45자 이내). 구체적인 답 내용을 짚어줘.\n" +
    "- lab_tip: 이 학생에게 잘 맞을 연구실 분위기를 한 문장으로(60자 이내).\n" +
    "- 진단, 대학원 적합도, 진로 판단은 절대 언급하지 마.\n" +
    'JSON만 출력: {"type":"owl","scores":{"owl":0,"collector":0,"presenter":0,"crafter":0,"rocket":0,"mood":0},"highlights":["...","...","..."],"lab_tip":"..."}'
  );
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  if (ALLOWED_ORIGIN && req.headers.origin && req.headers.origin !== ALLOWED_ORIGIN)
    return res.status(403).json({ error: "forbidden" });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ error: "no_api_key" });

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return res.status(429).json({ error: "rate_limited" });

  const body = req.body || {};
  try {
    if (body.kind === "react") {
      const text = await claude(reactPrompt(clip(body.q, 300), clip(body.a, 300)), 200);
      return res.status(200).json({ text: text.slice(0, 200) });
    }

    if (body.kind === "result") {
      const answers = (Array.isArray(body.answers) ? body.answers : [])
        .slice(0, 10)
        .map((x) => ({ q: clip(x && x.q, 300), a: clip(x && x.a, 300) }));
      if (!answers.length) return res.status(400).json({ error: "no_answers" });

      const raw = await claude(resultPrompt(answers), 700);
      const m = raw.match(/\{[\s\S]*\}/);
      const v = m ? JSON.parse(m[0]) : null;
      if (!v || !KEYS.includes(v.type)) return res.status(502).json({ error: "bad_result" });

      const scores = {};
      KEYS.forEach((k) => (scores[k] = Math.max(0, Number(v.scores && v.scores[k]) || 0)));
      return res.status(200).json({
        type: v.type,
        scores,
        highlights: (Array.isArray(v.highlights) ? v.highlights : [])
          .filter((h) => typeof h === "string")
          .slice(0, 3)
          .map((h) => h.slice(0, 120)),
        lab_tip: typeof v.lab_tip === "string" ? v.lab_tip.slice(0, 150) : null,
      });
    }

    return res.status(400).json({ error: "unknown_kind" });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "server_error" });
  }
}
