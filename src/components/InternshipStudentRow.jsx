import { ChevronRight } from 'lucide-react';
import './InternshipStudentRow.css';

const InternshipStudentRow = ({ internship, rowNumber, onClick }) => {
  const deptAbbr = {
    'Computer Science & Engineering': 'CSE',
    'Electronics & Communication Engg': 'ECE',
    'Information Technology': 'IT',
    'Mechanical Engineering': 'ME'
  }[internship.department] || internship.department?.substring(0, 3).toUpperCase();

  return (
    <button className="intern-row" onClick={onClick} aria-label={`View ${internship.studentName}'s internship details`}>
      <span className="intern-row-number">{String(rowNumber).padStart(2, '0')}</span>
      <div className="intern-row-avatar">
        <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(internship.studentName)}&background=1e3a8a&color=fff&size=96&bold=true`} alt={internship.studentName} />
      </div>
      <div className="intern-row-info">
        <span className="intern-row-name">{internship.studentName}</span>
        <span className="intern-row-dept">{deptAbbr}</span>
      </div>
      <div className="intern-row-company">
        <span className="intern-row-company-name">{internship.company}</span>
        <span className="intern-row-role">{internship.role}</span>
      </div>
      <span className="intern-row-duration">{internship.duration}</span>
      <ChevronRight size={18} className="intern-row-arrow" />
    </button>
  );
};

export default InternshipStudentRow;
