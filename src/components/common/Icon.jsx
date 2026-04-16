function Icon({ name, className = 'h-7 w-7' }) {
  const props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    'aria-hidden': 'true',
  }

  switch (name) {
    case 'chevron':
      return (
        <svg {...props}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      )
    case 'bell':
      return (
        <svg {...props}>
          <path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8" />
          <path d="M10.5 19a1.5 1.5 0 0 0 3 0" />
        </svg>
      )
    case 'check':
      return (
        <svg {...props}>
          <path d="M20 6 9 17l-5-5" />
        </svg>
      )
    case 'arrow-right':
      return (
        <svg {...props}>
          <path d="M5 12h14" />
          <path d="m13 5 7 7-7 7" />
        </svg>
      )
    case 'arrow-up':
      return (
        <svg {...props}>
          <path d="m12 19 0-14" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      )
    case 'arrow-down':
      return (
        <svg {...props}>
          <path d="m12 5 0 14" />
          <path d="m19 12-7 7-7-7" />
        </svg>
      )
    case 'urgent':
    case 'stethoscope':
      return (
        <svg {...props}>
          <path d="M6 4v5a4 4 0 0 0 8 0V4" />
          <path d="M10 13v2a4 4 0 0 0 8 0v-1" />
          <path d="M18 13a2.5 2.5 0 1 0 0 5" />
        </svg>
      )
    case 'primary':
      return (
        <svg {...props}>
          <path d="M12 5c3.5 0 6 2.8 6 6.2 0 4.5-4.5 7.8-6 8.8-1.5-1-6-4.3-6-8.8C6 7.8 8.5 5 12 5Z" />
          <path d="M12 8v6" />
          <path d="M9 11h6" />
        </svg>
      )
    case 'mental':
      return (
        <svg {...props}>
          <path d="M9 4h5a6 6 0 0 1 6 6v1a6 6 0 0 1-6 6h-1l-4 3v-3H9a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Z" />
          <path d="M9.5 10.5c.5-1.1 1.4-1.7 2.5-1.7 1.5 0 2.5 1 2.5 2.3 0 1.3-.8 2-1.8 2.7-.8.5-1.2 1-1.2 1.7" />
          <path d="M12 18h.01" />
        </svg>
      )
    case 'chronic':
      return (
        <svg {...props}>
          <path d="M4 12h5l1.5-4 3 8 2-4H20" />
        </svg>
      )
    case 'prescription':
    case 'rx':
      return (
        <svg {...props}>
          <path d="M7 4h7l3 3v13H7Z" />
          <path d="M14 4v4h4" />
          <path d="m9 17 5-5" />
          <path d="m9 12 6 6" />
        </svg>
      )
    case 'doctor':
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M6 20a6 6 0 0 1 12 0" />
          <path d="M9 13.5 8 18" />
          <path d="M15 13.5 16 18" />
        </svg>
      )
    case 'calendar':
      return (
        <svg {...props}>
          <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
          <path d="M7 3v4" />
          <path d="M17 3v4" />
          <path d="M3.5 10h17" />
          <path d="M12 12v5" />
          <path d="M9.5 14.5h5" />
        </svg>
      )
    case 'headset':
      return (
        <svg {...props}>
          <path d="M4 12a8 8 0 0 1 16 0" />
          <rect x="4" y="12" width="3.5" height="6" rx="1.5" />
          <rect x="16.5" y="12" width="3.5" height="6" rx="1.5" />
          <path d="M12 18v2a2 2 0 0 1-2 2h-1" />
        </svg>
      )
    case 'claims':
      return (
        <svg {...props}>
          <path d="M7 4h7l3 3v11l-3 2-4-2-3 2-3-2V6Z" />
          <path d="M12 8v6" />
          <path d="M9 11h6" />
        </svg>
      )
    case 'schedule':
      return (
        <svg {...props}>
          <rect x="3.5" y="5" width="17" height="15" rx="3" />
          <path d="M8 3v4" />
          <path d="M16 3v4" />
          <circle cx="15" cy="15" r="3.5" />
          <path d="M15 13.7V15l1.3 1.3" />
        </svg>
      )
    case 'automation':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="4" />
          <path d="M19 12h2" />
          <path d="M3 12h2" />
          <path d="M12 3v2" />
          <path d="M12 19v2" />
          <path d="m17.5 6.5 1.4-1.4" />
          <path d="m5.1 18.9 1.4-1.4" />
          <path d="m17.5 17.5 1.4 1.4" />
          <path d="m5.1 5.1 1.4 1.4" />
        </svg>
      )
    case 'database':
      return (
        <svg {...props}>
          <ellipse cx="12" cy="5.5" rx="6.5" ry="2.5" />
          <path d="M5.5 5.5v5c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5v-5" />
          <path d="M5.5 10.5v5c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5v-5" />
        </svg>
      )
    case 'facebook':
      return (
        <svg {...props}>
          <path d="M13 20v-6h2.3l.7-3H13V9.4c0-.9.3-1.4 1.5-1.4H16V5.2c-.3 0-1.3-.2-2.4-.2-2.4 0-4.1 1.4-4.1 4.2V11H7v3h2.5v6" />
        </svg>
      )
    case 'twitter':
      return (
        <svg {...props}>
          <path d="M22 5.8c-.7.3-1.4.5-2.1.6.8-.5 1.3-1.1 1.6-2-.7.4-1.6.8-2.4.9A3.7 3.7 0 0 0 12.8 8c0 .3 0 .7.1 1A10.5 10.5 0 0 1 5.3 5.2a3.7 3.7 0 0 0 1.1 5c-.6 0-1.2-.2-1.7-.5 0 1.8 1.3 3.4 3.1 3.7-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.6 2 2.8 3.8 2.8A7.5 7.5 0 0 1 4 18.2 10.6 10.6 0 0 0 9.7 20c6.9 0 10.8-5.8 10.8-10.8v-.5c.7-.6 1.3-1.3 1.8-2" />
        </svg>
      )
    case 'instagram':
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="4.5" />
          <circle cx="12" cy="12" r="3.5" />
          <circle cx="17.2" cy="6.8" r=".8" fill="currentColor" stroke="none" />
        </svg>
      )
    default:
      return null
  }
}

export default Icon
