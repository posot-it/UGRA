# 학부연구생 성향 테스트 (React 버전)

`../type-test/index.html` 한 파일짜리 테스트를 Vite + React 프로젝트로 나눈 버전이에요. 화면과 동작은 같아요.

## 폴더 구성

```
type-test-app/
├─ index.html              # 빈 틀. React가 #root 안에 화면을 그려요
├─ package.json            # 쓰는 라이브러리와 명령어 목록
├─ vite.config.js          # Vite 설정
└─ src/
   ├─ main.jsx             # 시작점: App을 #root에 붙여요
   ├─ App.jsx              # 어느 화면을 보여줄지(첫 화면 → 대화 → 결과) 정해요
   ├─ data/                # 글만 모아둔 곳. 문구 수정은 여기서
   │  ├─ types.js          # 6가지 유형 설명
   │  ├─ questions.js      # 질문 7개와 선택지
   │  └─ reactions.js      # 하선배 반응 멘트
   ├─ lib/
   │  └─ score.js          # 점수 계산, 공유 문구 만들기
   ├─ components/          # 화면 조각
   │  ├─ Intro.jsx         # 첫 화면
   │  ├─ LabDeskArt.jsx    # 첫 화면 그림
   │  ├─ Chat.jsx          # 대화 화면
   │  ├─ Result.jsx        # 결과 화면
   │  ├─ TypeIcon.jsx      # 유형 아이콘
   │  └─ ReportTeaser.jsx  # 유료 리포트 예고
   └─ styles/              # 화면별 CSS
```

## 내 컴퓨터에서 실행하기

Node.js(LTS 버전)가 설치되어 있어야 해요.

```bash
cd type-test-app
npm install      # 처음 한 번: 라이브러리 내려받기 (node_modules 폴더가 생겨요)
npm run dev      # 미리보기 서버 실행 → 터미널에 나오는 주소를 브라우저로 열기
```

파일을 저장하면 브라우저가 바로 새로고침돼요. 끌 때는 터미널에서 `Ctrl + C`.

## 배포용 파일 만들기

```bash
npm run build    # dist/ 폴더에 완성본이 생겨요
npm run preview  # 완성본을 미리 확인
```

## Vercel로 배포하기

GitHub Pages는 빌드를 하지 않아서 이 폴더를 그대로 열 수 없어요. Vercel에서 새 프로젝트로 이 저장소를 가져올 때 아래처럼 정하면 돼요.

| 항목 | 값 |
| --- | --- |
| Root Directory | `type-test-app` |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |

기존 `type-test/index.html`은 그대로 두었기 때문에 `posot-it.github.io/UGRA/type-test/` 주소는 계속 열려요.

## 자주 고치는 곳

| 바꾸고 싶은 것 | 파일 |
| --- | --- |
| 질문과 선택지 | `src/data/questions.js` |
| 유형 설명, 강점, 잘 맞는 연구실 | `src/data/types.js` |
| 하선배 반응 멘트 | `src/data/reactions.js` |
| 유료 리포트 예고 문구 | `src/components/ReportTeaser.jsx` |
| 색, 글꼴 | `src/styles/base.css` |

재미로 보는 테스트이며 전문 심리검사가 아니에요.
