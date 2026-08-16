function base(props) {
  return {
    xmlns: 'http://www.w3.org/2000/svg',
    width: props.size || 20,
    height: props.size || 20,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: props.strokeWidth || 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: props.className,
  };
}

export function IconFlame(props) {
  return (
    <svg {...base(props)}>
      <path d="M12 2c1 3-2 4.5-2 7.5A2 2 0 0 0 12 12a2 2 0 0 0 2-2.5" />
      <path d="M8.5 12.5C7 14 6.5 15.5 6.5 17a5.5 5.5 0 0 0 11 0c0-3-1.5-4.5-2.5-6-1 2-2 2.5-2 2.5-.5-2-2-3-2-3-1 1.5-2.5 2.5-2.5 2z" />
    </svg>
  );
}

export function IconTrendingUp(props) {
  return (
    <svg {...base(props)}>
      <polyline points="3 17 9 11 13 15 21 6" />
      <polyline points="14 6 21 6 21 13" />
    </svg>
  );
}

export function IconClock(props) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function IconCalendar(props) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="5" width="17" height="16" rx="3" />
      <path d="M8 3v4M16 3v4M3.5 10h17" />
    </svg>
  );
}

export function IconAlertTriangle(props) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.5 21.5 20h-19L12 3.5z" />
      <path d="M12 10v4.5M12 17.2v.1" />
    </svg>
  );
}

export function IconCheckCircle(props) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.3 12.2 2.5 2.5 5-5.4" />
    </svg>
  );
}

export function IconListWarning(props) {
  return (
    <svg {...base(props)}>
      <path d="M4 6.5h11M4 12h7M4 17.5h5" />
      <circle cx="19" cy="16" r="4" />
      <path d="M19 14.3v1.8M19 17.7v.1" />
    </svg>
  );
}

export function IconUserPlus(props) {
  return (
    <svg {...base(props)}>
      <circle cx="9" cy="8.5" r="3.5" />
      <path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6" />
      <path d="M18 8v6M15 11h6" />
    </svg>
  );
}

export function IconHeartPulse(props) {
  return (
    <svg {...base(props)}>
      <path d="M12.5 5.6c1.7-2 5-1.7 6.4.4 1.5 2.2 1 5-1.3 7.3L12.5 18l-5.1-4.7c-2.3-2.3-2.8-5.1-1.3-7.3 1.4-2.1 4.7-2.4 6.4-.4z" />
      <path d="M7.5 12h2l1.3-2.5L12.3 14l1.4-2h2.8" />
    </svg>
  );
}

export function IconShieldCheck(props) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.5 19 6v5.5c0 4.5-2.9 7.6-7 9-4.1-1.4-7-4.5-7-9V6l7-2.5z" />
      <path d="m9 12 2 2 4-4.3" />
    </svg>
  );
}

export function IconSend(props) {
  return (
    <svg {...base(props)}>
      <path d="M21 3 3 10.5l7.5 3L14 21l7-18z" />
      <path d="M10.5 13.5 21 3" />
    </svg>
  );
}

export function IconLogOut(props) {
  return (
    <svg {...base(props)}>
      <path d="M9 4H5.5A1.5 1.5 0 0 0 4 5.5v13A1.5 1.5 0 0 0 5.5 20H9" />
      <path d="M15 16.5 20 12l-5-4.5" />
      <path d="M20 12H9" />
    </svg>
  );
}

export function IconChevronLeft(props) {
  return (
    <svg {...base(props)}>
      <polyline points="14.5 5 8 12 14.5 19" />
    </svg>
  );
}

export function IconChevronRight(props) {
  return (
    <svg {...base(props)}>
      <polyline points="9.5 5 16 12 9.5 19" />
    </svg>
  );
}

export function IconSwap(props) {
  return (
    <svg {...base(props)}>
      <path d="M4 8h13.5M17.5 8 14 4.5M20 16H6.5M6.5 16 10 19.5" />
    </svg>
  );
}

export function IconRotate(props) {
  return (
    <svg {...base(props)}>
      <path d="M4 12a8 8 0 0 1 14-5.3L20 9" />
      <path d="M20 4v5h-5" />
      <path d="M20 12a8 8 0 0 1-14 5.3L4 15" />
      <path d="M4 20v-5h5" />
    </svg>
  );
}

export function IconSpinner(props) {
  return (
    <svg {...base(props)} className={`icon-spin ${props.className || ''}`}>
      <path d="M12 3a9 9 0 1 0 9 9" />
    </svg>
  );
}

export function IconSparkPulse(props) {
  return (
    <svg {...base(props)}>
      <path d="M3 12h4l2-6 3 12 2-8 1.5 2H21" />
    </svg>
  );
}
