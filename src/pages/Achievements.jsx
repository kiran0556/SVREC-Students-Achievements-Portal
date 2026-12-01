import { achievements } from '../data/mockData';
import { Trophy, Award, Calendar, MapPin, Building, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import './Achievements.css';

const Achievements = () => {
  // Featured achievement (first one)
  const featured = achievements[0];
  const remaining = achievements.slice(1);

  return (
    <div className="achievements-page">
      <PageHeader
        badgeIcon={Trophy}
        badgeText="Excellence & Recognition"
        title="Student Achievements"
        subtitle={"Celebrating national and international victories\nthat define our students' excellence"}
      />

      {/* Featured Achievement Showcase */}
      <section className="featured-achievement-section">
        <div className="container">
          <div className="section-header-inline">
            <div>
              <h2 className="section-title">Featured Achievement</h2>
              <p className="section-subtitle">Spotlight on exceptional accomplishment</p>
            </div>
            <Award className="section-icon" size={32} />
          </div>

          <div className="featured-card">
            <div className="featured-content">
              <div className="featured-left">
                <div className="featured-image-wrapper">
                  <img 
                    src={featured.image} 
                    alt={featured.title}
                    className="featured-image"
                  />
                  <div className={`featured-level-badge ${featured.level.toLowerCase()}`}>
                    {featured.level}
                  </div>
                </div>
              </div>

              <div className="featured-right">
                <div className="featured-meta">
                  <span className="meta-badge">{featured.category}</span>
                  <span className="meta-year">{featured.year}</span>
                </div>
                <h3 className="featured-title">{featured.title}</h3>
                <p className="featured-description">{featured.description}</p>

                <div className="featured-student-card">
                  <div className="student-avatar">
                    {featured.studentName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="student-name">{featured.studentName}</div>
                    <div className="student-dept">Computer Science & Engineering</div>
                  </div>
                </div>

                <div className="featured-details-grid">
                  <div className="detail-item">
                    <Calendar size={20} className="detail-icon" />
                    <div>
                      <div className="detail-label">Date</div>
                      <div className="detail-value">{featured.date}</div>
                    </div>
                  </div>

                  <div className="detail-item">
                    <Building size={20} className="detail-icon" />
                    <div>
                      <div className="detail-label">Organization</div>
                      <div className="detail-value">{featured.organization}</div>
                    </div>
                  </div>

                  <div className="detail-item">
                    <Award size={20} className="detail-icon" />
                    <div>
                      <div className="detail-label">Category</div>
                      <div className="detail-value">{featured.category}</div>
                    </div>
                  </div>

                  <div className="detail-item">
                    <MapPin size={20} className="detail-icon" />
                    <div>
                      <div className="detail-label">Level</div>
                      <div className="detail-value">{featured.level}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Grid */}
      <section className="achievements-grid-section">
        <div className="container">
          <div className="section-header-simple">
            <h2 className="section-title">All Achievements</h2>
            <p className="section-subtitle">Recognition of excellence across multiple domains</p>
          </div>

          <div className="achievements-grid">
            {remaining.map((achievement) => (
              <div key={achievement.id} className="achievement-card">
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
                        {achievement.studentName.includes('Arjun') ? 'CSE' : 
                         achievement.studentName.includes('Priya') ? 'CSE' :
                         achievement.studentName.includes('Rahul') ? 'ECE' :
                         achievement.studentName.includes('Sneha') ? 'CSE' :
                         achievement.studentName.includes('Vikram') ? 'ME' :
                         achievement.studentName.includes('Ananya') ? 'CSE' :
                         achievement.studentName.includes('Karthik') ? 'IT' : 'ECE'}
                        · {achievement.year}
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
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Achievements;
