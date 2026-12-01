/* Realistic CSS-Based Trophy Component */
import './TrophyRealistic.css';

const TrophyRealistic = () => {
  return (
    <div className="trophy-realistic">
      {/* Trophy Cup */}
      <div className="trophy-cup">
        <div className="cup-top"></div>
        <div className="cup-body">
          <div className="cup-shine-left"></div>
          <div className="cup-shine-right"></div>
          <div className="cup-highlight"></div>
        </div>
        <div className="cup-base"></div>
      </div>
      
      {/* Trophy Handles */}
      <div className="trophy-handle trophy-handle-left"></div>
      <div className="trophy-handle trophy-handle-right"></div>
      
      {/* Trophy Stand */}
      <div className="trophy-stand">
        <div className="stand-tier-1"></div>
        <div className="stand-tier-2"></div>
        <div className="stand-tier-3"></div>
        <div className="stand-base"></div>
      </div>
    </div>
  );
};

export default TrophyRealistic;
