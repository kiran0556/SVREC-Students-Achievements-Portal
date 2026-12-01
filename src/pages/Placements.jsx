import { useState, useRef } from 'react';
import { Briefcase } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import PlacementCompanyCard from '../components/PlacementCompanyCard';
import PlacementCompanyDetails from '../components/PlacementCompanyDetails';
import { companyPlacements } from '../data/mockData';
import './Placements.css';

const Placements = () => {
  const [selectedCompany, setSelectedCompany] = useState(null);
  const detailsRef = useRef(null);

  const handleCompanyClick = (company) => {
    setSelectedCompany(company);
    // Smooth scroll to details panel after state update
    setTimeout(() => {
      detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  return (
    <div className="placements-page">
      <PageHeader
        badgeIcon={Briefcase}
        badgeText="Career Success"
        title="Campus Placements"
        subtitle={"Students placed at top companies\naround the world"}
      />

      <div className="placements-content">
        <div className="container">
          <h2 className="section-heading">Our Recruiting Companies</h2>
          <p className="section-subheading">
            Click any company to view detailed placement statistics
          </p>

          <div className="company-cards-grid">
            {companyPlacements.map((company) => (
              <PlacementCompanyCard
                key={company.id}
                company={company}
                isSelected={selectedCompany?.id === company.id}
                onClick={() => handleCompanyClick(company)}
              />
            ))}
          </div>

          <div ref={detailsRef} className="details-panel-wrapper">
            <PlacementCompanyDetails company={selectedCompany} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Placements;
