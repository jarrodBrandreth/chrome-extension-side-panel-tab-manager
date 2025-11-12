/**
 * Base Icon component to wrap Material Icons
 */
export function IconWrapper({ pathD, ...props }: IconProps) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 -960 960 960"
      fill="currentColor"
      {...props}
    >
      <path d={pathD} />
    </svg>
  );
}

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  pathD: string;
}
