'use client'

export function ScholarCrest({ size = 56, rounded = 'rounded-2xl' }) {
  const iconSize = Math.round(size * 0.56)
  return (
    <div
      className={`relative ${rounded} shadow-md flex items-center justify-center flex-shrink-0`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: 'linear-gradient(135deg, #0F1E36 0%, #173056 50%, #0E6B6B 100%)',
        border: '1px solid rgba(212, 168, 83, 0.7)',
      }}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M18 6L4 13L18 20L32 13L18 6Z" fill="#FAF8F5" />
        <path
          d="M9 16.5V23.5C9 26.2 13 28.5 18 28.5C23 28.5 27 26.2 27 23.5V16.5L18 21L9 16.5Z"
          fill="#D4A853"
        />
        <path d="M30 14.2V22" stroke="#D4A853" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="30" cy="23" r="1.8" fill="#FAF8F5" />
      </svg>
    </div>
  )
}

export function ScholarCrestInline({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flex-shrink-0"
    >
      <path d="M18 6L4 13L18 20L32 13L18 6Z" fill="#FAF8F5" />
      <path
        d="M9 16.5V23.5C9 26.2 13 28.5 18 28.5C23 28.5 27 26.2 27 23.5V16.5L18 21L9 16.5Z"
        fill="#D4A853"
      />
      <path d="M30 14.2V22" stroke="#D4A853" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="30" cy="23" r="1.8" fill="#FAF8F5" />
    </svg>
  )
}
