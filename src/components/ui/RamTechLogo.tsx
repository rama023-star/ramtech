interface RamTechLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

export const RamTechLogo = ({
  variant = 'light',
  showTagline = false,
  className = '',
}: RamTechLogoProps) => (
  <span
    role="img"
    aria-label={showTagline ? 'RAM TECH — Engineering Technology' : 'RAM TECH'}
    className={`ram-tech-brand ram-tech-brand--${variant} ${className}`}
  >
    <span className="ram-tech-brand__badge" aria-hidden="true">
      {/* Keep the complete supplied artwork inside the circular frame. */}
      <svg
        viewBox="280 155 720 770"
        className="ram-tech-brand__artwork"
        preserveAspectRatio="xMidYMid meet"
        focusable="false"
      >
        <image href={`${import.meta.env.BASE_URL}brand/ram-tech-logo.jpeg`} width="1280" height="1081" />
      </svg>
    </span>
    <span className="ram-tech-brand__wordmark" aria-hidden="true">
      <span className="ram-tech-brand__tech">RAM TECH</span>
      <span className="ram-tech-brand__tagline">
        {showTagline ? 'Engineering Technology' : 'Enterprise Solutions'}
      </span>
    </span>
  </span>
);
