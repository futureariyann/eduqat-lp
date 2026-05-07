import React from "react";

type IconProps = { className?: string };

const wrap = (path: React.ReactNode) =>
  function Icon({ className = "w-5 h-5" }: IconProps) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {path}
      </svg>
    );
  };

export const UsersIcon = wrap(
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx={9} cy={7} r={4} />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </>,
);

export const GroupsIcon = wrap(
  <>
    <rect x={3} y={4} width={7} height={7} rx={1.5} />
    <rect x={14} y={4} width={7} height={7} rx={1.5} />
    <rect x={3} y={13} width={7} height={7} rx={1.5} />
    <rect x={14} y={13} width={7} height={7} rx={1.5} />
  </>,
);

export const DashboardIcon = wrap(
  <>
    <path d="M3 3h7v9H3z" />
    <path d="M14 3h7v5h-7z" />
    <path d="M14 12h7v9h-7z" />
    <path d="M3 16h7v5H3z" />
  </>,
);

export const AiIcon = wrap(
  <>
    <path d="M12 2v4" />
    <path d="M12 18v4" />
    <path d="M4.93 4.93l2.83 2.83" />
    <path d="M16.24 16.24l2.83 2.83" />
    <path d="M2 12h4" />
    <path d="M18 12h4" />
    <path d="M4.93 19.07l2.83-2.83" />
    <path d="M16.24 7.76l2.83-2.83" />
    <circle cx={12} cy={12} r={4} />
  </>,
);

export const GradeIcon = wrap(
  <>
    <path d="M9 11l3 3L22 4" />
    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
  </>,
);

export const CertificateIcon = wrap(
  <>
    <circle cx={12} cy={9} r={5} />
    <path d="M9 13.5V21l3-2 3 2v-7.5" />
  </>,
);

export const AdminIcon = wrap(
  <>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" />
  </>,
);

export const CohortIcon = wrap(
  <>
    <rect x={3} y={4} width={18} height={16} rx={2} />
    <path d="M16 2v4" />
    <path d="M8 2v4" />
    <path d="M3 10h18" />
    <circle cx={8} cy={15} r={1.2} fill="currentColor" />
    <circle cx={12} cy={15} r={1.2} fill="currentColor" />
    <circle cx={16} cy={15} r={1.2} fill="currentColor" />
  </>,
);

export const EmailIcon = wrap(
  <>
    <rect x={3} y={5} width={18} height={14} rx={2} />
    <path d="M3 7l9 6 9-6" />
  </>,
);

export const ChatIcon = wrap(
  <>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    <circle cx={9} cy={10} r={1} fill="currentColor" />
    <circle cx={13} cy={10} r={1} fill="currentColor" />
    <circle cx={17} cy={10} r={1} fill="currentColor" />
  </>,
);

export const VoiceIcon = wrap(
  <>
    <rect x={9} y={2} width={6} height={12} rx={3} />
    <path d="M5 10v2a7 7 0 0 0 14 0v-2" />
    <path d="M12 19v3" />
    <path d="M8 22h8" />
  </>,
);

export const SlidesIcon = wrap(
  <>
    <rect x={3} y={4} width={18} height={12} rx={2} />
    <path d="M9 20h6" />
    <path d="M12 16v4" />
    <path d="M8 9l3 2 5-3" />
  </>,
);

export const BuilderIcon = wrap(
  <>
    <rect x={3} y={3} width={18} height={18} rx={2} />
    <path d="M3 9h18" />
    <path d="M9 21V9" />
  </>,
);

export const CartIcon = wrap(
  <>
    <circle cx={9} cy={20} r={1.5} />
    <circle cx={18} cy={20} r={1.5} />
    <path d="M3 4h2l2.4 12a2 2 0 0 0 2 1.6h7.5a2 2 0 0 0 2-1.5L21 8H6" />
  </>,
);

export const NotifyIcon = wrap(
  <>
    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.7 21a2 2 0 0 1-3.4 0" />
  </>,
);

export const TrackIcon = wrap(
  <>
    <path d="M3 17l4-4 4 4 4-6 4 6" />
    <path d="M3 21h18" />
    <path d="M3 4v17" />
    <path d="M21 4v17" />
  </>,
);

export const TailoredIcon = wrap(
  <>
    <path d="M12 2l3 6 6 .9-4.5 4.4 1 6.7L12 17l-5.5 3 1-6.7L3 8.9 9 8z" />
  </>,
);

export const CurrencyIcon = wrap(
  <>
    <circle cx={12} cy={12} r={9} />
    <path d="M12 6v12" />
    <path d="M15.5 9.5c0-1.4-1.6-2.5-3.5-2.5s-3.5 1.1-3.5 2.5 1.6 2 3.5 2.5c2 .5 3.5 1.1 3.5 2.5s-1.6 2.5-3.5 2.5-3.5-1.1-3.5-2.5" />
  </>,
);

export const ChevronDownIcon = wrap(<path d="M6 9l6 6 6-6" />);

export const ArrowRightIcon = wrap(
  <>
    <path d="M5 12h14" />
    <path d="M12 5l7 7-7 7" />
  </>,
);

export const CheckIcon = wrap(<path d="M5 13l4 4L19 7" />);

export const SparklesIcon = wrap(
  <>
    <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z" />
    <path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />
    <path d="M5 4l.5 1.5L7 6l-1.5.5L5 8l-.5-1.5L3 6l1.5-.5z" />
  </>,
);

export const ShieldIcon = wrap(
  <>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </>,
);

// Audience hero icons (larger, decorative)
export const EmployeeAudienceIcon = wrap(
  <>
    <circle cx={12} cy={8} r={4} />
    <path d="M4 22a8 8 0 0 1 16 0" />
    <path d="M2 18.5a4 4 0 0 1 4-1.5" />
    <path d="M22 18.5a4 4 0 0 0-4-1.5" />
  </>,
);

export const OutsourceAudienceIcon = wrap(
  <>
    <path d="M8 12h8" />
    <path d="M12 8v8" />
    <circle cx={6} cy={6} r={3} />
    <circle cx={18} cy={6} r={3} />
    <circle cx={6} cy={18} r={3} />
    <circle cx={18} cy={18} r={3} />
    <path d="M9 6h6" />
    <path d="M9 18h6" />
    <path d="M6 9v6" />
    <path d="M18 9v6" />
  </>,
);

export const CustomerAudienceIcon = wrap(
  <>
    <circle cx={12} cy={12} r={3} />
    <circle cx={12} cy={12} r={9} />
    <path d="M12 1v2" />
    <path d="M12 21v2" />
    <path d="M1 12h2" />
    <path d="M21 12h2" />
  </>,
);

export const EnterpriseAudienceIcon = wrap(
  <>
    <path d="M3 21V7l9-4 9 4v14" />
    <path d="M9 21v-6h6v6" />
    <path d="M9 9h.01" />
    <path d="M15 9h.01" />
    <path d="M9 13h.01" />
    <path d="M15 13h.01" />
    <path d="M3 21h18" />
  </>,
);

export const capabilityIconMap = {
  users: UsersIcon,
  groups: GroupsIcon,
  dashboard: DashboardIcon,
  ai: AiIcon,
  grade: GradeIcon,
  certificate: CertificateIcon,
  admin: AdminIcon,
  cohort: CohortIcon,
  email: EmailIcon,
  chat: ChatIcon,
  voice: VoiceIcon,
  slides: SlidesIcon,
  builder: BuilderIcon,
  cart: CartIcon,
  notify: NotifyIcon,
  track: TrackIcon,
  tailored: TailoredIcon,
  currency: CurrencyIcon,
};

export const audienceIconMap = {
  employee: EmployeeAudienceIcon,
  outsource: OutsourceAudienceIcon,
  customer: CustomerAudienceIcon,
  enterprise: EnterpriseAudienceIcon,
};
