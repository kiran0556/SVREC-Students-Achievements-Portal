import './CertificationCard.css';

const CertificationCard = ({ certification }) => {
  return (
    <div className="certification-card">
      <div className="certification-image-wrapper">
        <img 
          src={certification.image} 
          alt={certification.certificationName}
          className="certification-image"
        />
      </div>
      
      <div className="certification-card-content">
        <h3 className="certification-name">{certification.certificationName}</h3>
        <p className="certification-student">{certification.studentName}</p>
        <p className="certification-org">{certification.issuingOrganization}</p>
        <div className="certification-meta">
          <span className="certification-category">{certification.category}</span>
          <span className="certification-date">{certification.issueDate}</span>
        </div>
        <p className="certification-credential">ID: {certification.credentialId}</p>
      </div>
    </div>
  );
};

export default CertificationCard;
