import { useEffect } from 'react';
import { X, MapPin, Calendar, Clock, Briefcase, DollarSign, Star } from 'lucide-react';
import './InternshipModal.css';

const InternshipModal = ({ internship, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  return (
    <div className="im-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="im-card" onClick={(e) => e.stopPropagation()}>
        <button className="im-close" onClick={onClose} aria-label="Close modal"><X size={20} /></button>

        {/* Header */}
        <div className="im-header">
          <img className="im-avatar" src={`https://ui-avatars.com/api/?name=${encodeURIComponent(internship.studentName)}&background=1e3a8a&color=fff&size=128&bold=true`} alt={internship.studentName} />
          <div className="im-header-info">
            <h2 className="im-name">{internship.studentName}</h2>
            <p className="im-dept">{internship.department} • {internship.year}</p>
            <div className="im-company-badge">
              <Briefcase size={14} />
              <span>{internship.company} — {internship.role}</span>
            </div>
          </div>
        </div>

        {/* Duration grid */}
        <div className="im-grid-4">
          <div className="im-info-card"><Calendar size={16} /><span className="im-info-label">Start</span><span className="im-info-value">{internship.startDate}</span></div>
          <div className="im-info-card"><Calendar size={16} /><span className="im-info-label">End</span><span className="im-info-value">{internship.endDate}</span></div>
          <div className="im-info-card"><Clock size={16} /><span className="im-info-label">Duration</span><span className="im-info-value">{internship.duration}</span></div>
          <div className="im-info-card"><Briefcase size={16} /><span className="im-info-label">Type</span><span className="im-info-value">{internship.internshipType}</span></div>
          <div className="im-info-card"><DollarSign size={16} /><span className="im-info-label">Stipend</span><span className="im-info-value im-info-value--gold">{internship.stipend}</span></div>
          <div className="im-info-card"><MapPin size={16} /><span className="im-info-label">Location</span><span className="im-info-value">{internship.location}</span></div>
        </div>

        {/* Technologies */}
        {internship.technologies && (
          <div className="im-section">
            <h3 className="im-section-title">Technologies</h3>
            <div className="im-tech-badges">
              {internship.technologies.map((tech, i) => <span key={i} className="im-tech-badge">{tech}</span>)}
            </div>
          </div>
        )}

        {/* Responsibilities */}
        {internship.responsibilities && (
          <div className="im-section">
            <h3 className="im-section-title">Responsibilities</h3>
            <ul className="im-responsibilities">
              {internship.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
          </div>
        )}

        {/* Experience */}
        {internship.experience && (
          <div className="im-section">
            <h3 className="im-section-title">Experience</h3>
            <p className="im-experience-text">{internship.experience}</p>
          </div>
        )}

        {/* Outcome */}
        {internship.outcome && (
          <div className="im-outcome-box">
            <Star size={16} className="im-outcome-icon" />
            <div>
              <p className="im-outcome-label">Achievement & Outcome</p>
              <p className="im-outcome-text">{internship.outcome}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InternshipModal;
