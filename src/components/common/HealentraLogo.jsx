import { useId } from 'react'

function HealentraLogo({ textClassName = 'text-white', compact = false }) {
  const baseId = useId().replaceAll(':', '')
  const blueGradientId = `${baseId}-blue`
  const greenGradientId = `${baseId}-green`

  return (
    <div className="flex items-center gap-2.5 sm:gap-3">
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className={
          compact
            ? 'h-8 w-8 sm:h-10 sm:w-10'
            : 'h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14'
        }
      >
        <defs>
          <linearGradient id={blueGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3ab5f2" />
            <stop offset="100%" stopColor="#2395e6" />
          </linearGradient>
          <linearGradient id={greenGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a6d83c" />
            <stop offset="100%" stopColor="#7fc63d" />
          </linearGradient>
        </defs>
        <rect x="6" y="20" width="28" height="14" rx="7" fill={`url(#${blueGradientId})`} />
        <rect x="20" y="6" width="14" height="28" rx="7" fill={`url(#${blueGradientId})`} />
        <rect x="30" y="20" width="28" height="14" rx="7" fill={`url(#${greenGradientId})`} />
        <path
          d="M39 10c-9 6-14 17-15 29-1 7 1 13 6 18-1-10 2-18 8-26 4-6 7-13 8-21-2-1-4-1-7 0Z"
          fill="#0d1d3f"
        />
      </svg>
      <span
        className={`text-balance font-semibold tracking-[-0.04em] ${compact ? 'text-[1.9rem] sm:text-[2.25rem] lg:text-[2.7rem]' : 'text-[1.85rem] leading-none sm:text-[2.2rem] lg:text-[2.8rem]'} ${textClassName}`}
      >
        Healentra
      </span>
    </div>
  )
}

export default HealentraLogo
