import { useEffect, useRef, useState } from 'react'
import { QUESTIONS } from '../data/questions.js'
import { pickReaction } from '../data/reactions.js'
import '../styles/chat.css'

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const GREETING = `안녕하세요! 저는 이 랩 박사과정 하선배예요. 연구실에서 생길 법한 상황 ${QUESTIONS.length}개를 물어볼게요. 정답은 없으니까 제일 나다운 걸 골라 주세요.`
const RETRY_GREETING = '다시 해볼까요? 이번엔 다른 답도 골라 보세요.'

// 메시지 하나 = { from: 'senpai' | 'me', text, label?, waiting? }
export default function Chat({ retry, onFinish }) {
  const [messages, setMessages] = useState([{ from: 'senpai', text: retry ? RETRY_GREETING : GREETING }])
  const [step, setStep] = useState(0) // 지금 몇 번째 질문인지 (0부터)
  const [busy, setBusy] = useState(true) // 선배가 말하는 중엔 버튼을 잠가요
  const counts = useRef({}) // 유형별로 몇 번 골랐는지
  const logRef = useRef(null)

  const add = (msg) => setMessages((prev) => [...prev, msg])
  const replaceLast = (msg) => setMessages((prev) => [...prev.slice(0, -1), msg])

  function askQuestion(index) {
    add({ from: 'senpai', label: `상황 ${index + 1}`, text: QUESTIONS[index].situation })
    setBusy(false)
  }

  // 처음 화면에 들어오면 인사 → 잠깐 뒤 첫 질문
  useEffect(() => {
    const timer = setTimeout(() => askQuestion(0), 500)
    return () => clearTimeout(timer)
  }, [])

  // 새 메시지가 오면 맨 아래로 스크롤
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [messages])

  async function choose(option) {
    if (busy) return
    setBusy(true)
    add({ from: 'me', text: option.text })
    counts.current[option.type] = (counts.current[option.type] ?? 0) + 1

    add({ from: 'senpai', text: '…', waiting: true })
    await wait(650)
    replaceLast({ from: 'senpai', text: pickReaction(option.type) })

    const next = step + 1
    setStep(next)
    if (next < QUESTIONS.length) {
      await wait(350)
      askQuestion(next)
    } else {
      add({ from: 'senpai', text: '좋아요, 답변 다 모았어요! 결과 정리하는 중이에요…' })
      await wait(500)
      onFinish(counts.current)
    }
  }

  const question = QUESTIONS[step]
  const showOptions = !busy && question

  return (
    <section id="chat">
      <div className="wrap">
        <div className="box">
          <div className="top">
            <div className="av">하</div>
            <div className="who">
              <b>하선배</b>
              <small>가상의 박사과정 선배</small>
            </div>
            <div className="prog">
              <span>
                {step} / {QUESTIONS.length}
              </span>
              <div className="bar">
                <i style={{ width: `${(step / QUESTIONS.length) * 100}%` }} />
              </div>
            </div>
          </div>

          <div className="log" ref={logRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={['m', m.from === 'me' ? 'u' : 's', m.label && 'q', m.waiting && 'wait'].filter(Boolean).join(' ')}>
                {m.label && <b>{m.label}</b>}
                <span>{m.text}</span>
              </div>
            ))}
          </div>

          <div className="chips">
            {showOptions &&
              question.options.map((option) => (
                <button key={option.text} type="button" onClick={() => choose(option)}>
                  {option.text}
                </button>
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}
