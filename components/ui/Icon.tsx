type IconName =
  | "sparkles"
  | "terminal"
  | "cube"
  | "bolt"
  | "layout"
  | "rocket"
  | "check"
  | "play"
  | "arrow";

type Props = {
  name: IconName;
  className?: string;
};

const paths: Record<IconName, React.ReactNode> = {
  sparkles: (
    <path
      d="M12 3l1.9 4.8L18.8 9.7 14 11.6 12 16.4 10 11.6 5.2 9.7 10 7.8 12 3zM18.5 14.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  terminal: (
    <>
      <path d="M5 7l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 16h6" strokeLinecap="round" />
    </>
  ),
  cube: (
    <>
      <path
        d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 3v9l8 4.5M12 12L4 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  bolt: (
    <path
      d="M13 2L4.5 13.5H11l-1 8.5 8.5-11.5H12l1-8.5z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 9v11" strokeLinecap="round" />
    </>
  ),
  rocket: (
    <path
      d="M5 15c-1 2-1 4-1 4s2 0 4-1m1-3c5-5 9-9 9-12 0 0-7 0-12 5l-3 3 3 3 .9-1zM14 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  check: <path d="M5 12l4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />,
  play: <path d="M8 5.5v13l11-6.5-11-6.5z" strokeLinejoin="round" />,
  arrow: (
    <path d="M5 12h14m-6-6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  ),
};

export default function Icon({ name, className }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
