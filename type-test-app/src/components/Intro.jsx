import LabDeskArt from './LabDeskArt.jsx'
import { QUESTIONS } from '../data/questions.js'
import { TYPE_KEYS } from '../data/types.js'
import '../styles/intro.css'

export default function Intro({ onStart }) {
  return (
    <section id="intro">
      <div className="wrap">
        <div>
          <h1>
            나는 어떤
            <br />
            <mark>학부연구생</mark>일까?
          </h1>
          <p className="lead">
            하선배가 연구실에서 생길 법한 상황 {QUESTIONS.length}가지를 물어봐요. 편하게 고르면 나의 연구생 유형과 잘 맞는
            연구실 분위기를 알려드려요.
          </p>
          <button className="go" type="button" onClick={onStart}>
            선배랑 대화 시작하기
          </button>
          <div className="meta">
            <span>상황 질문 {QUESTIONS.length}개</span>
            <span>약 3분</span>
            <span>{TYPE_KEYS.length}가지 유형</span>
          </div>
          <p className="fine">재미로 보는 테스트예요. 전문 심리검사가 아니고, 답변은 어디에도 저장되지 않아요.</p>
        </div>
        <LabDeskArt />
      </div>
    </section>
  )
}
