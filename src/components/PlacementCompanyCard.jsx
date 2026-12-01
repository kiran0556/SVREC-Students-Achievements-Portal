import './PlacementCompanyCard.css';

const PlacementCompanyCard = ({ company, isSelected, onClick }) => {
  const { companyName, logoInitial, brandColor, studentsSelected, highestPackage, tier } = company;

  return (
    <button
      className={`pcc-card${isSelected ? ' pcc-card--selected' : ''}`}
      onClick={onClick}
      aria-pressed={isSelected}
      aria-label={`View placement details for ${companyName}`}
    >
      {/* Brand accent top bar */}
      <div className="pcc-brand-bar" style={{ background: brandColor }} />

      {/* Card inner */}
      <div className="pcc-inner">
        {isSelected && (
          <span className="pcc-selected-badge" aria-hidden="true">✓</span>
        )}
        <span className={`pcc-tier pcc-tier--${tier}`}>
          {tier === 'product' ? 'Product' : 'Service'}
        </span>

        <div className="pcc-logo" style={{ background: brandColor }} aria-hidden="true">
          {logoInitial}
        </div>

        <h3 className="pcc-name">{companyName}</h3>

        <div className="pcc-stats">
          <p className="pcc-students">
            <span className="pcc-students-count">{studentsSelected}</span>&nbsp;students placed
          </p>
          <p className="pcc-package">
            Highest: <span className="pcc-package-value">{highestPackage}</span>
          </p>
        </div>
      </div>

      <div className="pcc-footer">
        <span className="pcc-footer-text">{isSelected ? '✓ Selected — scroll down for details' : 'Click to view details'}</span>
      </div>
    </button>
  );
};

export default PlacementCompanyCard;
