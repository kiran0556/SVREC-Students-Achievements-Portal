import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, ChevronRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { certificationCategories } from '../data/mockData';
import './Certifications.css';

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const studentListRef = useRef(null);
  const navigate = useNavigate();

  const handleCertClick = (cert) => {
    setSelectedCert(cert);
    setTimeout(() => {
      studentListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return (
    <div className="certifications-page">
      <PageHeader
        badgeIcon={Award}
        badgeText="Professional Credentials"
        title="Certifications"
        subtitle={"Industry-recognized credentials earned\nby our talented students"}
      />

      <div className="cert-content">
        <div className="container">

          {/* Section heading */}
          <div className="cert-section-header">
            <h2 className="cert-section-title">Certification Categories</h2>
            <p className="cert-section-sub">Click a certification to view certified students</p>
          </div>

          {/* Category Cards */}
          <div className="cert-categories-grid">
            {certificationCategories.map((cert) => (
              <button
                key={cert.id}
                className={`cert-category-card ${selectedCert?.id === cert.id ? 'selected' : ''}`}
                onClick={() => handleCertClick(cert)}
                aria-pressed={selectedCert?.id === cert.id}
                aria-label={`View students certified in ${cert.name}`}
              >
                {/* Brand accent top bar */}
                <div style={{ height: '4px', background: cert.brandColor, width: '100%', flexShrink: 0 }} />

                {/* Card inner content */}
                <div className="cert-card-inner">
                  <div className="cert-logo-badge" style={{ background: cert.brandColor }}>
                    {cert.logoText}
                  </div>
                  <div className="cert-card-body">
                    <div className="cert-provider">{cert.provider}</div>
                    <h3 className="cert-name">{cert.name}</h3>
                    <p className="cert-desc">{cert.description}</p>
                  </div>
                </div>

                {/* Footer */}
                <div className="cert-card-footer">
                  <span className="cert-student-count">{cert.students.length} certified students</span>
                  <span className="cert-level-badge" style={{ borderColor: cert.brandColor, color: cert.brandColor }}>
                    {cert.level}
                  </span>
                </div>

                {selectedCert?.id === cert.id && (
                  <span className="cert-selected-tick" aria-hidden="true">✓</span>
                )}
              </button>
            ))}
          </div>

          {/* Student List Panel */}
          <div ref={studentListRef} className="cert-students-panel">
            {!selectedCert ? (
              <div className="cert-students-empty">
                <Award size={36} className="cert-empty-icon" />
                <p>Select a certification above to view certified students</p>
              </div>
            ) : (
              <div className="cert-students-list" key={selectedCert.id}>
                <div className="cert-students-header">
                  <div
                    className="cert-students-logo"
                    style={{ background: selectedCert.brandColor }}
                  >
                    {selectedCert.logoText}
                  </div>
                  <div>
                    <h3 className="cert-students-title">{selectedCert.name} — Certified Students</h3>
                    <p className="cert-students-subtitle">{selectedCert.fullName}</p>
                  </div>
                </div>

                <div className="cert-col-labels">
                  <span>#</span><span>Student</span><span>Certification</span><span>Action</span>
                </div>
                <div className="cert-student-rows">
                  {selectedCert.students.map((student, idx) => (
                    <div key={student.studentId} className="cert-student-row">
                      <span className="cert-student-number">{String(idx + 1).padStart(2, '0')}</span>
                      <div className="cert-student-info">
                        <span className="cert-student-name">{student.name}</span>
                        <span className="cert-student-dept">{student.department} · {student.year}</span>
                      </div>
                      <span className="cert-student-certname">{student.certName}</span>
                      <button
                        className="cert-student-profile-btn"
                        onClick={() => navigate(`/student-profile/${student.studentId}`)}
                        aria-label={`View profile of ${student.name}`}
                      >
                        View Profile <ChevronRight size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Certifications;
