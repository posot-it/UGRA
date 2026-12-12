# 학부연구생 성향 테스트

AI 선배 '하선배'와 연구실 상황 7가지를 대화하며 나의 학부연구생 유형과 잘 맞는 연구실 분위기를 알아보는 재미용 테스트예요.

## 구성

| 파일 | 하는 일 |
| --- | --- |
| `index.html` | 테스트 화면 전체 (질문, 대화, 결과) |
| `api/chat.js` | Vercel 서버 함수. 페이지 대신 Claude API를 불러요. API 키는 여기에만 있어요 |
| `.env.example` | 필요한 환경변수 목록 |

AI가 응답하지 않거나 API 키가 없으면 페이지가 자동으로 **선택지 모드**로 바뀌고, 결과는 그대로 나와요.

## 배포 방법 (Vercel)

### 1. Claude API 키 받기
1. [Claude Console](https://console.anthropic.com)에 가입하고 로그인해요. Claude 구독과 따로 결제돼요.
2. 결제 정보를 등록하고 크레딧을 조금 충전해요.
3. **월 사용 한도(spend limit)를 꼭 낮게 걸어두세요.** 예상치 못한 요금을 막는 가장 확실한 방법이에요.
4. API 키를 새로 만들고 복사해 둬요. 키는 절대 코드나 GitHub에 올리지 마세요.

### 2. Vercel에 올리기
1. [Vercel](https://vercel.com)에 GitHub 계정으로 가입해요.
2. 새 프로젝트를 만들고 이 저장소를 가져와요(Import). 프레임워크는 **Other**로 두면 돼요.
3. 환경변수(Environment Variables)에 아래를 넣어요.
   - `ANTHROPIC_API_KEY` = 1단계에서 복사한 키
4. Deploy를 누르면 `https://프로젝트이름.vercel.app` 같은 주소가 생겨요.

### 3. 마무리 보안 설정 (권장)
- 환경변수 `ALLOWED_ORIGIN`에 내 사이트 주소(예: `https://lab-type-test.vercel.app`)를 넣고 다시 배포해요. 다른 사이트가 내 서버 함수를 몰래 쓰는 걸 막아줘요.
- `RATE_LIMIT`로 한 사람(IP)이 10분 동안 보낼 수 있는 요청 수를 바꿀 수 있어요. 기본값은 30이에요. 서버가 여러 개로 나뉘면 완벽하게 막지 못하니 Console의 사용 한도가 진짜 안전장치예요.

## 환경변수

| 이름 | 필수 | 설명 |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | 예 | Claude API 키 |
| `CLAUDE_MODEL` | 아니요 | 기본 `claude-haiku-5-5` (빠르고 저렴한 모델) |
| `ALLOWED_ORIGIN` | 아니요 | 요청을 허용할 내 사이트 주소 |
| `RATE_LIMIT` | 아니요 | IP당 10분 요청 수, 기본 30 |

## 비용 감각
테스트 한 번에 AI 호출이 8번(반응 7번 + 결과 분석 1번) 일어나요. 가벼운 모델을 쓰면 한 번에 몇십 원 안팎일 거예요. 정확한 요금은 Claude Console의 가격표와 사용량 화면에서 확인하세요.

## 내 컴퓨터에서 실행해 보기
```bash
npm i -g vercel
cp .env.example .env.local   # 키 입력
vercel dev
```

## 안내 문구
재미로 보는 테스트이며 전문 심리검사가 아니에요. 대화 내용은 결과를 만드는 데만 쓰이고 서버에 저장하지 않아요. (Vercel 로그에는 오류 메시지만 남아요.)
