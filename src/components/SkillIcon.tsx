interface SkillIconProps {
  id: string;
  className?: string;
}

/**
 * Crisp custom vector icons for every resume-verified language, framework,
 * operating system, and cybersecurity instrument.
 */
export default function SkillIcon({ id, className = 'h-7 w-7' }: SkillIconProps) {
  switch (id) {
    case 'ts-python':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M15.8 4C11.2 4 11.5 6 11.5 6v2.8h4.5v.9H9.5S6 9.3 6 14.3c0 5 3 4.8 3 4.8h1.8v-2.4s-.1-3 3-3h5.1s2.8 0 2.8-2.8V6.8S22.1 4 15.8 4Zm-2.4 1.6a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"
            fill="#A09B99"
          />
          <path
            d="M16.2 28c4.6 0 4.3-2 4.3-2v-2.8H16v-.9h6.5s3.5.4 3.5-4.6c0-5-3-4.8-3-4.8h-1.8v2.4s.1 3-3 3h-5.1s-2.8 0-2.8 2.8v4.1S9.9 28 16.2 28Zm2.4-1.6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
            fill="#766F69"
          />
        </svg>
      );

    case 'ts-java':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M12.5 22.8c4.5 1 9.5-.2 10.6-1.4-2.5.7-6.4.9-9.1.4-1.2-.2-2-.6-1.5 1Z"
            fill="#766F69"
          />
          <path
            d="M10.5 25.3c5.6 1.4 12.2.2 13.7-1.4-3.1.9-8 1.2-11.5.5-1.5-.3-2.8-.8-2.2.9Z"
            fill="#766F69"
          />
          <path
            d="M18.2 5.2c1.8 2.6-2.8 4.4-3.6 6.8-.6 1.8.8 3.2 2.2 4.3-2.5-1.2-4.6-2.8-4.1-5.2.6-2.8 5.2-3.7 5.5-5.9Z"
            fill="#A09B99"
          />
          <path
            d="M21 8.8c1.1 1.9-1.7 3.2-2.1 5-.3 1.2.6 2.1 1.4 2.9-1.7-.9-3-2-2.7-3.7.4-2 3.2-2.7 3.4-4.2Z"
            fill="#A09B99"
          />
          <path
            d="M10.5 18.8c3.6 1 9.3.8 11.4-.7 1.3-.9.7-2.4-.7-2.4-1.1 0-2 .6-2 .6.9.2 1.2.9.6 1.4-1.4 1.1-5.8 1.3-8.6.4-1-.3-1.6.4-.7.7Z"
            fill="#766F69"
          />
        </svg>
      );

    case 'ts-javascript':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#A09B99" />
          <path
            d="M14.7 22.8c0 2-1.2 3-3 3-1.6 0-2.5-.8-3-1.8l1.6-1c.3.6.6 1 1.3 1 .7 0 1.1-.3 1.1-1.3v-7h2v7.1Zm5.9 3c-2 0-3.3-.9-3.9-2.2l1.6-1c.4.7 1 1.3 2.1 1.3.9 0 1.5-.4 1.5-1.1 0-.7-.6-1-1.6-1.4l-.6-.2c-1.6-.7-2.7-1.6-2.7-3.4 0-1.7 1.3-3 3.3-3 1.4 0 2.5.5 3.2 1.8l-1.6 1c-.4-.6-.8-.9-1.5-.9-.7 0-1.1.4-1.1 1 0 .7.4 1 1.4 1.4l.6.3c1.9.8 3 1.6 3 3.5 0 2-1.6 3-3.7 3Z"
            fill="#000000"
          />
        </svg>
      );

    case 'ts-html-css':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M5.5 5h11l-1 19-4.5 2-4.5-2L5.5 5Z" fill="#766F69" />
          <path d="M16.5 5h10l-1 19-4.5 2-4.5-2V5Z" fill="#A09B99" />
          <path d="M9 10.5h5.5M9.5 14.5H14M10 18.5h4" stroke="#000000" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M18 10.5h5.5M18 14.5h4.5M18 18.5h4" stroke="#000000" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'ts-react':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.4" fill="#A09B99" />
          <ellipse cx="16" cy="16" rx="11.5" ry="4.6" stroke="#A09B99" strokeWidth="1.6" />
          <ellipse
            cx="16"
            cy="16"
            rx="11.5"
            ry="4.6"
            transform="rotate(60 16 16)"
            stroke="#766F69"
            strokeWidth="1.6"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="11.5"
            ry="4.6"
            transform="rotate(120 16 16)"
            stroke="#A09B99"
            strokeWidth="1.6"
          />
        </svg>
      );

    case 'ts-sql':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="8.5" rx="9.5" ry="3.8" fill="#766F69" fillOpacity="0.28" stroke="#A09B99" strokeWidth="1.6" />
          <path d="M6.5 8.5v7.5c0 2.1 4.3 3.8 9.5 3.8s9.5-1.7 9.5-3.8V8.5" stroke="#A09B99" strokeWidth="1.6" />
          <path d="M6.5 16v7.5c0 2.1 4.3 3.8 9.5 3.8s9.5-1.7 9.5-3.8V16" stroke="#766F69" strokeWidth="1.6" />
        </svg>
      );

    case 'ts-rest-deluge':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="8" cy="16" r="3" stroke="#A09B99" strokeWidth="1.8" />
          <circle cx="24" cy="9" r="3" stroke="#A09B99" strokeWidth="1.8" />
          <circle cx="24" cy="23" r="3" stroke="#766F69" strokeWidth="1.8" />
          <path d="M10.8 14.8 21.2 10.2M10.8 17.2 21.2 21.8" stroke="#766F69" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'ts-burp':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#232323" fillOpacity="0.65" stroke="#766F69" strokeWidth="1.6" />
          <path
            d="M15.5 7v5.2L11 16h5.5v3.8L21 16h-4.5V25"
            stroke="#A09B99"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'ts-zap':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 4 6 8.2v7.2c0 6.1 4.2 10.7 10 12.6 5.8-1.9 10-6.5 10-12.6V8.2L16 4Z"
            fill="#232323"
            fillOpacity="0.7"
            stroke="#766F69"
            strokeWidth="1.6"
          />
          <path
            d="M17.5 9.5 12 16.5h4.2L14.5 22.5 20 15.5h-4.2l1.7-6Z"
            fill="#A09B99"
          />
        </svg>
      );

    case 'ts-nmap':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 16S9 9 16 9s11.5 7 11.5 7-4.5 7-11.5 7S4.5 16 4.5 16Z"
            fill="#232323"
            fillOpacity="0.6"
            stroke="#766F69"
            strokeWidth="1.6"
          />
          <circle cx="16" cy="16" r="4" stroke="#A09B99" strokeWidth="1.8" />
          <circle cx="16" cy="16" r="1.5" fill="#A09B99" />
        </svg>
      );

    case 'ts-wireshark':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#232323" fillOpacity="0.65" stroke="#766F69" strokeWidth="1.6" />
          <path
            d="M8 22h16M11 22c.5-7 5-12 10-13-1.5 4.2-1 8.5 1 13"
            stroke="#A09B99"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'ts-threat-intel':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 9h18l-8 7 8 7H7l8-7-8-7Z"
            fill="#232323"
            fillOpacity="0.7"
            stroke="#766F69"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="23.5" cy="16" r="2.2" fill="#A09B99" />
        </svg>
      );

    case 'ts-linux-win':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="5" y="6" width="22" height="20" rx="4" fill="#0D0C0C" stroke="#766F69" strokeWidth="1.6" />
          <path d="M10 13.5 13.5 16 10 18.5" stroke="#A09B99" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 18.5h5.5" stroke="#766F69" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'ts-virtualbox':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 4.5 26 10.2v11.6L16 27.5 6 21.8V10.2L16 4.5Z"
            fill="#232323"
            fillOpacity="0.65"
            stroke="#766F69"
            strokeWidth="1.6"
          />
          <path
            d="M9.5 16h3l2 4.5 3-9 2 4.5h3"
            stroke="#A09B99"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'ts-git':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="10.5" cy="9" r="2.5" stroke="#A09B99" strokeWidth="1.8" />
          <circle cx="10.5" cy="23" r="2.5" stroke="#A09B99" strokeWidth="1.8" />
          <circle cx="21.5" cy="14" r="2.5" stroke="#766F69" strokeWidth="1.8" />
          <path
            d="M10.5 11.5v9M10.5 11.5c0 3 2 2.5 8.5 2.5"
            stroke="#766F69"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="6" width="20" height="20" rx="5" stroke="#766F69" strokeWidth="1.6" />
          <circle cx="16" cy="16" r="3" fill="#A09B99" />
        </svg>
      );
  }
}
