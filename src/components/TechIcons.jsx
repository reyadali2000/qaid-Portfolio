export function TechIcon({ id, accent, className = 'h-7 w-7' }) {
  switch (id) {
    case 'csharp':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
            fill={accent}
            fillOpacity="0.18"
            stroke={accent}
            strokeWidth="1.6"
          />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fill={accent}
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            C#
          </text>
        </svg>
      );
    case 'dotnet':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="2.5"
            y="4"
            width="19"
            height="16"
            rx="4"
            fill={accent}
            fillOpacity="0.2"
            stroke={accent}
            strokeWidth="1.6"
          />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill={accent}
            fontSize="6.5"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            .NET
          </text>
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M8.5 16V8L16.8 18.2M15.5 8V13"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3.5"
            fill={accent}
            fillOpacity="0.2"
            stroke={accent}
            strokeWidth="1.6"
          />
          <text
            x="13"
            y="16"
            textAnchor="middle"
            fill={accent}
            fontSize="8.5"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            TS
          </text>
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill={accent} />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke={accent} strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke={accent}
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke={accent}
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'flutter':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M13.8 2.5L4.5 11.8L7.4 14.7L19.6 2.5H13.8Z" fill="#54C5F8" />
          <path d="M13.8 11.1L8.9 16L13.8 20.9H19.6L14.7 16L19.6 11.1H13.8Z" fill="#01579B" />
          <path d="M11.7 18.8L8.9 16L11.7 13.2L14.5 16L11.7 18.8Z" fill="#29B6F6" />
        </svg>
      );
    case 'dart':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5 7.5L13.5 3L20 9.5V17.5L15 21H7.5L4 17.5V9.5L5 7.5Z"
            fill="#00D2B8"
            fillOpacity="0.22"
            stroke="#0175C2"
            strokeWidth="1.5"
          />
          <path d="M6.5 9L14.5 5.5L18.5 9.5L14.5 18.5L6.5 15V9Z" fill="#0175C2" fillOpacity="0.55" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 6.5C9.3 6.5 7.6 7.8 7 10.5C8 9.2 9.1 8.7 10.4 9C11.2 9.2 11.7 9.8 12.3 10.4C13.3 11.4 14.4 12.5 16.8 12.5C19.5 12.5 21.2 11.2 21.8 8.5C20.8 9.8 19.7 10.3 18.4 10C17.6 9.8 17.1 9.2 16.5 8.6C15.5 7.6 14.4 6.5 12 6.5ZM7 12.5C4.3 12.5 2.6 13.8 2 16.5C3 15.2 4.1 14.7 5.4 15C6.2 15.2 6.7 15.8 7.3 16.4C8.3 17.4 9.4 18.5 11.8 18.5C14.5 18.5 16.2 17.2 16.8 14.5C15.8 15.8 14.7 16.3 13.4 16C12.6 15.8 12.1 15.2 11.5 14.6C10.5 13.6 9.4 12.5 7 12.5Z"
            fill={accent}
          />
        </svg>
      );
    case 'firebase':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5.5 17.5L8.2 3.5L12 10.5L5.5 17.5Z" fill="#FFA000" />
          <path d="M5.5 17.5L15.8 7.2L18.5 17.5L12 21.2L5.5 17.5Z" fill="#FFCA28" />
        </svg>
      );
    case 'sqlserver':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="3" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.5" />
          <path d="M4.5 6V12C4.5 13.66 7.86 15 12 15C16.14 15 19.5 13.66 19.5 12V6" stroke={accent} strokeWidth="1.5" />
          <path d="M4.5 12V18C4.5 19.66 7.86 21 12 21C16.14 21 19.5 19.66 19.5 18V12" stroke={accent} strokeWidth="1.5" />
        </svg>
      );
    case 'swagger':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.5" />
          <path d="M9.5 8.5C8 8.5 8 10.5 7 12C8 13.5 8 15.5 9.5 15.5M14.5 8.5C16 8.5 16 10.5 17 12C16 13.5 16 15.5 14.5 15.5" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5L21.5 12L12 21.5L2.5 12L12 2.5Z" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.5" />
          <circle cx="10" cy="10" r="1.5" fill={accent} />
          <circle cx="14.5" cy="12" r="1.5" fill={accent} />
          <circle cx="10" cy="15" r="1.5" fill={accent} />
          <path d="M10 11.5V13.5M11.2 10.7L13.3 11.5" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 16.2 5.22 19.75 9 21C9.48 21.08 9.65 20.8 9.65 20.55V18.8C7 19.38 6.45 17.65 6.45 17.65C6.02 16.55 5.4 16.26 5.4 16.26C4.54 15.67 5.46 15.68 5.46 15.68C6.41 15.75 6.91 16.66 6.91 16.66C7.75 18.1 9.12 17.68 9.68 17.44C9.76 16.83 10.01 16.41 10.28 16.17C8.16 15.93 5.93 15.11 5.93 11.45C5.93 10.41 6.3 9.56 6.91 8.89C6.81 8.65 6.49 7.67 7 6.35C7 6.35 7.8 6.09 9.63 7.33C10.39 7.12 11.2 7.01 12 7.01C12.8 7.01 13.61 7.12 14.37 7.33C16.2 6.09 17 6.35 17 6.35C17.51 7.67 17.19 8.65 17.09 8.89C17.7 9.56 18.07 10.41 18.07 11.45C18.07 15.12 15.84 15.93 13.71 16.16C14.05 16.46 14.35 17.04 14.35 17.94V20.55C14.35 20.8 14.52 21.09 15 21C18.78 19.75 21.5 16.2 21.5 12C21.5 6.75 17.25 2.5 12 2.5Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'api':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7 8L3 12L7 16M17 8L21 12L17 16M13.5 6L10.5 18" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'auth':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.8L19.5 6V11.8C19.5 16.4 16.3 20.4 12 21.5C7.7 20.4 4.5 16.4 4.5 11.8V6L12 2.8Z" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.6" />
          <path d="M9.5 12L11.3 13.8L14.8 10.2" stroke={accent} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'saas':
    case 'workflows':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="4" width="7" height="6" rx="1.5" stroke={accent} strokeWidth="1.5" />
          <rect x="14" y="4" width="7" height="6" rx="1.5" stroke={accent} strokeWidth="1.5" />
          <rect x="8.5" y="14" width="7" height="6" rx="1.5" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.5" />
          <path d="M6.5 10V12H17.5V10M12 12V14" stroke={accent} strokeWidth="1.5" />
        </svg>
      );
    case 'iis':
    case 'vmware':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4" width="17" height="6.5" rx="2" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.5" />
          <rect x="3.5" y="13.5" width="17" height="6.5" rx="2" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.5" />
          <circle cx="7" cy="7.25" r="1" fill={accent} />
          <circle cx="7" cy="16.75" r="1" fill={accent} />
          <path d="M12 7.25H17M12 16.75H17" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="4" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.5" />
          <path d="M8.5 12H15.5M12 8.5V15.5" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}
