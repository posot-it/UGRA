// 첫 화면 오른쪽의 "밤의 실험실 책상" 그림
export default function LabDeskArt() {
  return (
    <svg viewBox="0 0 480 380" role="img" aria-label="밤의 실험실 책상: 그래프가 뜬 모니터, 플라스크, 커피, 논문 더미, 창밖의 달">
      {/* 창문과 달 */}
      <rect x="250" y="22" width="200" height="150" rx="10" fill="#14207a" />
      <line x1="350" y1="22" x2="350" y2="172" stroke="#2a44f0" strokeWidth="6" />
      <line x1="250" y1="97" x2="450" y2="97" stroke="#2a44f0" strokeWidth="6" />
      <circle cx="410" cy="58" r="20" fill="#fff6c2" />
      <circle cx="420" cy="52" r="18" fill="#14207a" />
      <circle cx="285" cy="50" r="2" fill="#fff" />
      <circle cx="312" cy="130" r="2" fill="#fff" />
      <circle cx="388" cy="140" r="2" fill="#fff" />

      {/* 책상 */}
      <rect x="0" y="292" width="480" height="20" rx="4" fill="#0f1a66" />
      <rect x="20" y="312" width="14" height="68" fill="#0f1a66" />
      <rect x="446" y="312" width="14" height="68" fill="#0f1a66" />

      {/* 모니터와 그래프 */}
      <rect x="70" y="120" width="210" height="140" rx="12" fill="#0d1450" />
      <rect x="82" y="132" width="186" height="116" rx="6" fill="#fff" />
      <path d="M96 230 L130 210 L158 218 L190 182 L220 190 L254 150" fill="none" stroke="#2a44f0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="254" cy="150" r="7" fill="#ff4f9a" />
      <line x1="96" y1="238" x2="256" y2="238" stroke="#c9d0ff" strokeWidth="2" />
      <rect x="160" y="260" width="30" height="20" fill="#0d1450" />
      <rect x="128" y="278" width="94" height="14" rx="4" fill="#0d1450" />

      {/* 플라스크 */}
      <path d="M330 196 h26 v36 l30 52 a8 8 0 0 1 -7 12 h-72 a8 8 0 0 1 -7 -12 l30 -52 z" fill="#e8ecff" />
      <path d="M316 256 h54 l14 26 a6 6 0 0 1 -5 9 h-72 a6 6 0 0 1 -5 -9 z" fill="#ff4f9a" />
      <circle cx="334" cy="270" r="4" fill="#ffd0e5" />
      <circle cx="352" cy="279" r="3" fill="#ffd0e5" />
      <rect x="326" y="188" width="34" height="10" rx="3" fill="#c9d0ff" />

      {/* 커피 */}
      <rect x="400" y="246" width="44" height="46" rx="6" fill="#fff" />
      <path d="M444 258 a12 12 0 0 1 0 22" fill="none" stroke="#fff" strokeWidth="6" />
      <path d="M412 238 q6 -10 0 -18 M426 238 q6 -10 0 -18" stroke="#c9d0ff" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* 논문 더미 */}
      <rect x="24" y="270" width="96" height="10" rx="2" fill="#ffffff" transform="rotate(-3 72 275)" />
      <rect x="20" y="258" width="92" height="10" rx="2" fill="#dfe4ff" transform="rotate(4 66 263)" />
      <rect x="28" y="246" width="88" height="10" rx="2" fill="#fff" transform="rotate(-2 72 251)" />

      {/* 모니터에 붙은 포스트잇 */}
      <g transform="rotate(6 227 116)">
        <rect x="200" y="96" width="54" height="40" fill="#ffe36b" />
        <path d="M210 112 h30 M210 122 h22" stroke="#7a6400" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  )
}
