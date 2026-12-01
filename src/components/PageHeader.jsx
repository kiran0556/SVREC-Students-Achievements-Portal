import './PageHeader.css';

/**
 * Reusable global inner-page header component.
 *
 * Props:
 *  - badgeIcon  : lucide-react icon component (e.g. Trophy)
 *  - badgeText  : string shown next to the icon in the pill badge
 *  - title      : main heading text
 *  - subtitle   : sub-heading text; supports "\n" for line breaks
 */
const PageHeader = ({ badgeIcon: BadgeIcon, badgeText, title, subtitle }) => {
  // Split on literal "\n" as well as real newline characters
  const subtitleLines = subtitle ? subtitle.split(/\\n|\n/) : [];

  return (
    <div className="ph-header">
      {/* Layered background */}
      <div className="ph-background" aria-hidden="true">
        <div className="ph-gradient" />
        <div className="ph-pattern" />
      </div>

      <div className="container">
        <div className="ph-content">
          {/* Badge */}
          {(BadgeIcon || badgeText) && (
            <div className="ph-badge">
              {BadgeIcon && <BadgeIcon size={16} aria-hidden="true" />}
              {badgeText && <span>{badgeText}</span>}
            </div>
          )}

          {/* Title */}
          <h1 className="ph-title">{title}</h1>

          {/* Subtitle – render each segment separated by <br> */}
          {subtitleLines.length > 0 && (
            <p className="ph-subtitle">
              {subtitleLines.map((line, i) => (
                <span key={i}>
                  {line}
                  {i < subtitleLines.length - 1 && (
                    <br className="ph-subtitle-break" />
                  )}
                </span>
              ))}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PageHeader;
