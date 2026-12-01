import { useState } from 'react';
import { Briefcase } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import InternshipStudentRow from '../components/InternshipStudentRow';
import InternshipModal from '../components/InternshipModal';
import { internships, students } from '../data/mockData';
import './Internships.css';

const Internships = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedInternship, setSelectedInternship] = useState(null);

  const handleRowClick = (internship) => {
    const student = students.find(s => s.id === internship.studentId);
    setSelectedInternship({ ...internship, studentImage: student?.image });
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedInternship(null);
  };

  return (
    <div className="internships-page">
      <PageHeader
        badgeIcon={Briefcase}
        badgeText="Industry Experience"
        title="Student Internships"
        subtitle={"Real-world experience at leading\ntechnology companies"}
      />

      <div className="internships-content">
        <div className="container">
          <div className="internships-list-header">
            <span className="list-col-num">#</span>
            <span className="list-col-avatar" aria-hidden="true"></span>
            <span className="list-col-student">Student</span>
            <span className="list-col-company">Company / Role</span>
            <span className="list-col-dur">Duration</span>
            <span className="list-col-action" aria-hidden="true"></span>
          </div>
          <div className="internships-list">
            {internships.map((internship, index) => (
              <InternshipStudentRow
                key={internship.id}
                internship={internship}
                rowNumber={index + 1}
                onClick={() => handleRowClick(internship)}
              />
            ))}
          </div>
        </div>
      </div>

      {isModalOpen && selectedInternship && (
        <InternshipModal internship={selectedInternship} onClose={handleClose} />
      )}
    </div>
  );
};

export default Internships;
