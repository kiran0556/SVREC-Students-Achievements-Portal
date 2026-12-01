import { useNavigate } from 'react-router-dom';
import { leaderboard } from '../data/mockData';
import { Trophy, ChevronRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import './Leaderboard.css';

const Leaderboard = () => {
  const navigate = useNavigate();

  const handleStudentClick = (student) => {
    navigate(`/student-profile/${student.studentId}`);
  };

  return (
    <div className="leaderboard-page">
      <PageHeader
        badgeIcon={Trophy}
        badgeText="Top Performers"
        title="Achievement Leaderboard"
        subtitle={"Ranking our most accomplished students\nbased on overall excellence"}
      />

      <div className="leaderboard-content">
        <div className="container">
          <div className="lb-list-header">
            <span className="lb-col-rank">Rank</span>
            <span className="lb-col-avatar" aria-hidden="true"></span>
            <span className="lb-col-student">Student</span>
            <span className="lb-col-points">Points</span>
            <span className="lb-col-achievements">Achievements</span>
            <span className="lb-col-coding">Coding</span>
            <span className="lb-col-cgpa">CGPA</span>
            <span className="lb-col-action" aria-hidden="true"></span>
          </div>
          <div className="lb-list">
            {leaderboard.map((student) => (
              <button
                key={student.id}
                className={`lb-row lb-row--rank-${Math.min(student.rank, 4)}`}
                onClick={() => handleStudentClick(student)}
                aria-label={`View ${student.studentName}'s profile — Rank ${student.rank}`}
              >
                {/* Rank */}
                <div className={`lb-rank-badge lb-rank-badge--${Math.min(student.rank, 4)}`}>
                  {student.rank <= 3 ? ['🥇', '🥈', '🥉'][student.rank - 1] : student.rank}
                </div>

                {/* Avatar */}
                <div className="lb-avatar-wrap">
                  <img src={student.profileImage} alt={student.studentName} className="lb-avatar" />
                </div>

                {/* Name + dept */}
                <div className="lb-student-info">
                  <span className="lb-name">{student.studentName}</span>
                  <span className="lb-dept">{student.department} · {student.year}</span>
                </div>

                {/* Points */}
                <div className="lb-metric">
                  <span className="lb-metric-value lb-metric-value--gold">{student.totalPoints.toLocaleString()}</span>
                  <span className="lb-metric-label">Points</span>
                </div>

                {/* Achievements */}
                <div className="lb-metric">
                  <span className="lb-metric-value">{student.achievementsCount}</span>
                  <span className="lb-metric-label">Achievements</span>
                </div>

                {/* Coding Score */}
                <div className="lb-metric">
                  <span className="lb-metric-value lb-metric-value--blue">{student.codingScore}</span>
                  <span className="lb-metric-label">Coding</span>
                </div>

                {/* CGPA */}
                <div className="lb-metric">
                  <span className="lb-metric-value">{student.cgpa}</span>
                  <span className="lb-metric-label">CGPA</span>
                </div>

                {/* Arrow */}
                <ChevronRight size={18} className="lb-arrow" />
              </button>
            ))}
          </div>

          <p className="lb-note">
            * Click any student to view their full achievement profile
          </p>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
