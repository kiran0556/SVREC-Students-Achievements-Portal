import { Calendar, Building, ArrowRight } from 'lucide-react';
import './AchievementCard.css';

const AchievementCard = ({ achievement }) => {
  // Department mapping helper
  const getDepartment = (studentName) => {
    if (studentName.includes('Arjun') || studentName.includes('Priya') || 
        studentName.includes('Sneha') || studentName.includes('Ananya')) return 'CSE';
    if (studentName.includes('Rahul') || studentName.includes('Neha')) return 'ECE';
    if (studentName.includes('Vikram')) return 'ME';
    if (studentName.includes('Karthik')) return 'IT';
    return 'CSE';
  };

  return (
    <div className="achievement-card">
      <div className="card-image-wrapper">
        <img 
          src={achievement.image} 
          alt={achievement.title}
          className="card-image"
        />
        <div className={`card-level-badge ${achievement.level.toLowerCase()}`}>
          {achievement.level}
        </div>
      </div>

      <div className="card-body">
        <div className="card-category-badge">{achievement.category}</div>
        <h3 className="card-title">{achievement.title}</h3>

        <div className="card-student-info">
          <div className="student-avatar-small">
            {achievement.studentName.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <div className="card-student-name">{achievement.studentName}</div>
            <div className="card-student-meta">
              {getDepartment(achievement.studentName)} · {achievement.year}
            </div>
          </div>
        </div>

        <div className="card-details">
          <div className="card-detail">
            <Calendar size={16} />
            <span>{achievement.date}</span>
          </div>
          <div className="card-detail">
            <Building size={16} />
            <span>{achievement.organization}</span>
          </div>
        </div>
      </div>

      <div className="card-footer">
        <button className="card-action-btn">
          View Details
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default AchievementCard;
