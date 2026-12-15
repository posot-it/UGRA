import { useState } from 'react'
import TypeIcon from './TypeIcon.jsx'
import ReportTeaser from './ReportTeaser.jsx'
import { TYPES, TYPE_KEYS, SCALES } from '../data/types.js'
import { shareText } from '../lib/score.js'
import '../styles/result.css'

const COPY_LABEL = '결과 복사해서 공유하기'

export default function Result({ result, onRetry }) {
  const { type, scores } = result
  const me = TYPES[type]
  const mate = TYPES[me.mate]
  const [copyLabel, setCopyLabel] = useState(COPY_LABEL)

  // 비율이 높은 유형부터
  const ranked = [...TYPE_KEYS].sort((a, b) => scores[b] - scores[a])

  async function copy() {
    try {
      await navigator.clipboard.writeText(shareText(type))
      setCopyLabel('복사했어요!')
    } catch {
      setCopyLabel('복사가 안 돼요. 화면을 캡처해 주세요')
    }
    setTimeout(() => setCopyLabel(COPY_LABEL), 2200)
  }

  return (
    <section id="result">
      <div className="hero" style={{ background: me.color }}>
        <div className="wrap">
          <TypeIcon type={type} bg="rgba(0,0,0,.25)" />
          <div>
            <small>나의 학부연구생 유형은</small>
            <h2>{me.name}</h2>
            <p>{me.tagline}</p>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="grid">
          <div className="card w">
            <h3>어떤 연구생이냐면</h3>
            <p className="card-desc">{me.desc}</p>
            <b>답변에서 보인 모습</b>
            <ul>
              {me.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h3>이런 게 강점이에요</h3>
            <ul>
              {me.strengths.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h3>이럴 땐 지칠 수 있어요</h3>
            <ul>
              {me.tiring.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="card w">
            <h3>나랑 잘 맞는 연구실 분위기</h3>
            <p className="card-desc">{me.lab}</p>
            <div className="sc">
              {SCALES.map(([left, right], n) => (
                <div key={left}>
                  <div className="lb">
                    <span>{left}</span>
                    <span>{right}</span>
                  </div>
                  <div className="tr">
                    <i style={{ left: `${me.scale[n]}%`, background: me.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3>내 성향 분포</h3>
            <div className="dist">
              {ranked.map((key) => (
                <div key={key}>
                  <span>{TYPES[key].name}</span>
                  <s style={{ width: `${Math.max(scores[key], 2)}%`, background: TYPES[key].color }} />
                  <em>{scores[key]}%</em>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3>찰떡 랩메이트</h3>
            <div className="mate">
              <TypeIcon type={me.mate} bg={mate.color} />
              <div>
                <b>{mate.name}</b>
                <br />
                <span className="mate-desc">{mate.tagline}. 서로 부족한 부분을 채워주는 조합이에요.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="acts">
          <button className="go" type="button" onClick={copy}>
            {copyLabel}
          </button>
          <button className="ghost" type="button" onClick={onRetry}>
            다시 해보기
          </button>
        </div>

        <ReportTeaser />

        <p className="foot">
          재미로 보는 테스트예요. 실제 연구실을 고를 땐 랩 홈페이지, 선배 이야기, 직접 방문으로 분위기를 꼭 확인해 보세요.
        </p>
      </div>
    </section>
  )
}
