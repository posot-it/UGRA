// 유형별 동그란 아이콘. bg는 원 색, accent는 안쪽 포인트 색이에요.
const SHAPES = {
  owl: (accent) => (
    <>
      <circle cx="34" cy="40" r="15" fill="#fff" />
      <circle cx="66" cy="40" r="15" fill="#fff" />
      <circle cx="37" cy="42" r="6" fill={accent} />
      <circle cx="63" cy="42" r="6" fill={accent} />
      <path d="M45 58 L50 66 L55 58 Z" fill="#ffd34d" />
      <path d="M22 22 L34 28 M78 22 L66 28" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  collector: () => (
    <>
      <rect x="22" y="62" width="56" height="12" rx="3" fill="#fff" />
      <rect x="27" y="48" width="50" height="12" rx="3" fill="#fff" opacity=".8" />
      <rect x="24" y="34" width="52" height="12" rx="3" fill="#fff" />
      <rect x="30" y="20" width="44" height="12" rx="3" fill="#fff" opacity=".8" />
    </>
  ),
  presenter: (accent) => (
    <>
      <rect x="18" y="20" width="64" height="44" rx="5" fill="#fff" />
      <path d="M28 54 L42 40 L52 48 L70 30" fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M50 64 L50 78 M38 82 L50 74 L62 82" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  crafter: () => (
    <>
      <rect x="22" y="52" width="12" height="26" rx="2" fill="#fff" />
      <rect x="40" y="38" width="12" height="40" rx="2" fill="#fff" />
      <rect x="58" y="24" width="12" height="54" rx="2" fill="#fff" />
      <path d="M20 82 H80" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  rocket: (accent) => (
    <>
      <path d="M50 14 C64 26 66 48 60 66 H40 C34 48 36 26 50 14 Z" fill="#fff" />
      <circle cx="50" cy="40" r="7" fill={accent} />
      <path d="M40 58 L28 70 L40 68 Z M60 58 L72 70 L60 68 Z" fill="#fff" />
      <path d="M44 70 L50 86 L56 70 Z" fill="#ffd34d" />
    </>
  ),
  mood: (accent) => (
    <>
      <path d="M16 24 h44 a6 6 0 0 1 6 6 v20 a6 6 0 0 1 -6 6 h-28 l-10 9 v-9 h-6 a6 6 0 0 1 -6 -6 v-20 a6 6 0 0 1 6 -6 z" fill="#fff" />
      <path d="M72 40 h10 a6 6 0 0 1 6 6 v18 a6 6 0 0 1 -6 6 h-4 v8 l-9 -8 h-19 a6 6 0 0 1 -6 -6 v-2" fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="28" cy="40" r="3.5" fill={accent} />
      <circle cx="38" cy="40" r="3.5" fill={accent} />
      <circle cx="48" cy="40" r="3.5" fill={accent} />
    </>
  ),
}

export default function TypeIcon({ type, bg }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="50" fill={bg} />
      {SHAPES[type](bg)}
    </svg>
  )
}
