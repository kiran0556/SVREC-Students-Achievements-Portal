import './PlacementCompanyDetails.css';

/**
 * PlacementCompanyDetails
 *
 * Props:
 *  - company : object from companyPlacements array, or null
 */
const PlacementCompanyDetails = ({ company }) => {
  if (!company) {
    return (
      <div className="pcd-empty">
        <span className="pcd-empty-icon" aria-hidden="true">←</span>
        <p className="pcd-empty-text">Select a company to view placement details</p>
      </div>
    );
  }

  const {
    companyName,
    logoInitial,
    brandColor,
    studentsSelected,
    highestPackage,
    averagePackage,
    placementYear,
    location,
    roles,
    tier,
  } = company;

  return (
    <div className="pcd-panel" key={company.id}>
      {/* Header */}
      <div className="pcd-header">
        <div
          className="pcd-logo"
          style={{ background: brandColor }}
          aria-hidden="true"
        >
          {logoInitial}
        </div>
        <div className="pcd-header-text">
          <span className="pcd-overview-label">PLACEMENT OVERVIEW</span>
          <h2 className="pcd-company-name">{companyName}</h2>
          <span className={`pcd-tier pcd-tier--${tier}`}>
            {tier === 'product' ? '🏢 Product Company' : '🏭 Service Company'}
          </span>
        </div>
      </div>

      {/* Stats grid */}
      <div className="pcd-stats-grid">
        <div className="pcd-stat-card">
          <span className="pcd-stat-value pcd-stat-value--white">{studentsSelected}</span>
          <span className="pcd-stat-label">Students Selected</span>
        </div>
        <div className="pcd-stat-card">
          <span className="pcd-stat-value pcd-stat-value--gold">{highestPackage}</span>
          <span className="pcd-stat-label">Highest Package</span>
        </div>
        <div className="pcd-stat-card">
          <span className="pcd-stat-value pcd-stat-value--blue">{averagePackage}</span>
          <span className="pcd-stat-label">Average Package</span>
        </div>
        <div className="pcd-stat-card">
          <span className="pcd-stat-value pcd-stat-value--white">{placementYear}</span>
          <span className="pcd-stat-label">Placement Year</span>
        </div>
        <div className="pcd-stat-card">
          <span className="pcd-stat-value pcd-stat-value--white">{location}</span>
          <span className="pcd-stat-label">Location</span>
        </div>
      </div>

      {/* Roles section */}
      <div className="pcd-roles-section">
        <h3 className="pcd-roles-heading">Roles Offered</h3>
        <div className="pcd-roles-list">
          {roles.map((role, index) => (
            <span key={index} className="pcd-role-pill">
              {role}
            </span>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <p className="pcd-disclaimer">
        ⚠️ DEMO DATA ONLY — Not actual SVREC placement statistics
      </p>
    </div>
  );
};

export default PlacementCompanyDetails;
