import './StatCard.css';

const StatCard = ({ icon, number, label, color }) => {
  return (
    <div className="stat-card-component" style={{ '--accent-color': color }}>
      <div className="stat-card-icon">{icon}</div>
      <div className="stat-card-content">
        <h3 className="stat-card-number">{number}</h3>
        <p className="stat-card-label">{label}</p>
      </div>
    </div>
  );
};

export default StatCard;
