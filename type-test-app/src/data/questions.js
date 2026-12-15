// 하선배가 묻는 상황 7개
// 선택지 하나 = { text: 보여줄 문장, type: 점수가 올라가는 유형 }
export const QUESTIONS = [
  {
    situation: '랩에 들어온 첫 주예요. 선배가 "일단 이 논문 10편 읽어와요"라고 했어요. 어떻게 할래요?',
    options: [
      { text: '10편 다 읽고 관련 논문까지 더 찾아본다', type: 'collector' },
      { text: '핵심만 빠르게 읽고 바로 실험이나 코드를 돌려본다', type: 'owl' },
      { text: '읽은 내용을 표로 깔끔하게 정리해 공유한다', type: 'presenter' },
      { text: '같이 들어온 동기랑 나눠 읽고 서로 설명해준다', type: 'mood' },
    ],
  },
  {
    situation: '실험이 세 번 연속으로 실패했어요. 지금 기분과 다음 행동은?',
    options: [
      { text: '오늘 밤 될 때까지 다시 해본다', type: 'owl' },
      { text: '조건을 하나씩 바꾸며 기록표부터 만든다', type: 'crafter' },
      { text: '비슷한 실패 사례를 논문에서 찾아본다', type: 'collector' },
      { text: '선배나 동기에게 바로 물어본다', type: 'mood' },
      { text: '아예 다른 방법을 떠올려 본다', type: 'rocket' },
    ],
  },
  {
    situation: '다음 주 랩미팅에서 처음으로 발표를 맡았어요. 제일 먼저 하는 일은?',
    options: [
      { text: '슬라이드 스토리라인부터 짠다', type: 'presenter' },
      { text: '결과 숫자가 맞는지 다시 검증한다', type: 'crafter' },
      { text: '질문 나올 만한 배경 논문을 미리 읽는다', type: 'collector' },
      { text: '일단 다른 할 일 하다가 전날 몰아서 끝낸다', type: 'owl' },
    ],
  },
  {
    situation: '교수님이 "자유 주제로 하나 해봐요"라고 하셨어요. 첫 반응은?',
    options: [
      { text: '신난다! 벌써 아이디어가 다섯 개', type: 'rocket' },
      { text: '막막해요… 구체적인 방향이 있으면 좋겠다', type: 'crafter' },
      { text: '최근 리뷰 논문부터 훑어본다', type: 'collector' },
      { text: '랩 사람들 관심사와 이어지는 주제를 찾는다', type: 'mood' },
    ],
  },
  {
    situation: '연구실 생활에서 제일 행복할 것 같은 순간은 언제예요?',
    options: [
      { text: '그래프가 깔끔하게 딱 맞아떨어질 때', type: 'crafter' },
      { text: '내 발표에 교수님이 고개를 끄덕이실 때', type: 'presenter' },
      { text: '새로운 아이디어가 번쩍 떠오를 때', type: 'rocket' },
      { text: '몰입해서 시간 가는 줄 모를 때', type: 'owl' },
      { text: '랩원들이랑 야식 먹으며 수다 떨 때', type: 'mood' },
    ],
  },
  {
    situation: '기말고사 주간인데 교수님이 데이터 정리를 부탁하셨어요. 어떻게 할래요?',
    options: [
      { text: '시험공부랑 병행할 시간표부터 짠다', type: 'crafter' },
      { text: '일단 다 받고 밤새서 둘 다 해낸다', type: 'owl' },
      { text: '시험 끝나고 해도 될지 솔직하게 여쭤본다', type: 'presenter' },
      { text: '동기랑 나눠서 같이 처리한다', type: 'mood' },
    ],
  },
  {
    situation: '마지막 질문! 1년 뒤의 나는 어떤 모습이면 좋겠어요?',
    options: [
      { text: '학회 포스터 앞에서 내 연구를 설명하고 있다', type: 'presenter' },
      { text: '내 이름이 들어간 논문 초안을 쓰고 있다', type: 'collector' },
      { text: '내가 제안한 새 프로젝트를 이끌고 있다', type: 'rocket' },
      { text: '랩 사람들과 끈끈한 팀이 되어 있다', type: 'mood' },
      { text: '장비와 분석 툴을 다 꿰고 있다', type: 'crafter' },
    ],
  },
]
