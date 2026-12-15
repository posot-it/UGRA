import { TYPES, TYPE_KEYS } from '../data/types.js'

// counts 예: { owl: 2, mood: 3, crafter: 2 }
// → 가장 많이 고른 유형(type)과 유형별 비율(%)을 돌려줘요.
export function calcResult(counts) {
  const total = TYPE_KEYS.reduce((sum, key) => sum + (counts[key] ?? 0), 0)

  const scores = {}
  for (const key of TYPE_KEYS) {
    scores[key] = total ? Math.round(((counts[key] ?? 0) / total) * 100) : 0
  }

  // 동점이면 먼저 나온 쪽이 남아요. 시작값은 원래 버전과 같은 presenter.
  const type = TYPE_KEYS.reduce(
    (best, key) => ((counts[key] ?? 0) > (counts[best] ?? 0) ? key : best),
    'presenter',
  )

  if (!total) scores[type] = 100
  return { type, scores }
}

// "결과 복사해서 공유하기" 버튼으로 복사되는 글
export function shareText(type) {
  const t = TYPES[type]
  const mate = TYPES[t.mate]
  return [
    `나는 '${t.name}' 학부연구생!`,
    t.tagline,
    `잘 맞는 연구실: ${t.lab.split('. ')[0]}.`,
    `찰떡 랩메이트: ${mate.name}`,
    '- 학부연구생 성향 테스트',
  ].join('\n')
}
