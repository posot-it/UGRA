import { useState } from 'react'
import Intro from './components/Intro.jsx'
import Chat from './components/Chat.jsx'
import Result from './components/Result.jsx'
import { calcResult } from './lib/score.js'

// 화면은 세 단계: 첫 화면(intro) → 대화(chat) → 결과(result)
export default function App() {
  const [screen, setScreen] = useState('intro')
  const [result, setResult] = useState(null)
  const [round, setRound] = useState(0) // 다시 하기를 누를 때마다 대화를 새로 시작하려고 씀

  function handleFinish(counts) {
    setResult(calcResult(counts))
    setScreen('result')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleRetry() {
    setResult(null)
    setRound((r) => r + 1)
    setScreen('chat')
  }

  return (
    <>
      {screen === 'intro' && <Intro onStart={() => setScreen('chat')} />}
      {screen === 'chat' && <Chat key={round} retry={round > 0} onFinish={handleFinish} />}
      {screen === 'result' && result && <Result result={result} onRetry={handleRetry} />}
    </>
  )
}
