export function PhoneStatusBar() {
  return (
    <svg viewBox="0 0 402 50" className="block w-full fill-black" aria-hidden="true">
      <text x="44" y="34" fontFamily="Arial, sans-serif" fontSize="21" fontWeight="700">9:41</text>
      <circle cx="201" cy="25" r="10" />
      <circle cx="201" cy="25" r="5" fill="#202334" />
      <circle cx="203" cy="23" r="2" fill="#46516c" />
      <path d="M278 33v-5h4v5zm6 0v-9h4v9zm6 0V20h4v13zm6 0V16h4v17z" />
      <path d="M306 21q11-10 22 0l-3 3q-8-7-16 0zm4 5q7-7 14 0l-3 3q-4-4-8 0zm4 5q3-3 6 0l-3 3z" />
      <rect x="334" y="17" width="30" height="16" rx="4" fill="none" stroke="#555" strokeWidth="2" />
      <rect x="336.5" y="19.5" width="21" height="11" rx="2" />
      <path d="M366 22q5 3 0 6z" />
    </svg>
  );
}

export function AndroidNavigation() {
  return (
    <svg viewBox="0 0 402 48" className="block w-full" aria-hidden="true">
      <rect width="402" height="48" fill="white" />
      <g fill="#35363a">
        <path d="M88 24 105 14V34Z" stroke="#35363a" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="201" cy="24" r="11" />
        <rect x="294" y="14" width="20" height="20" rx="3" />
      </g>
    </svg>
  );
}
