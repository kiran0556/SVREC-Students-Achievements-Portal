import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Award, Code, Briefcase, Star, ExternalLink } from 'lucide-react';
import {
  getStudentById, getAchievementsByStudentId, getCertificationsByStudentId,
  getCodingRanksByStudentId, getPlacementsByStudentId, getInternshipsByStudentId,
  getProjectsByStudentId
} from '../data/mockData';
import './StudentProfile.css';

const PLATFORM_COLORS = {
  'LeetCode': '#FFA116', 'CodeChef': '#5B4638', 'Codeforces': '#1F8DD6',
  'HackerRank': '#00EA64', 'GeeksforGeeks': '#2F8D46',
};

const StudentProfile = () => {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const student = getStudentById(parseInt(studentId));

  if (!student) {
    return (
      <div className="sp-not-found">
        <div className="sp-not-found-icon">🎓</div>
        <h2>Student not found</h2>
        <p>No student with ID "{studentId}" exists.</p>
        <button className="sp-back-btn sp-back-btn--standalone" onClick={() => navigate('/students')}>
          <ArrowLeft size={16} /> Back to Students
        </button>
      </div>
    );
  }

  const achievements = getAchievementsByStudentId(student.id);
  const certifications = getCertificationsByStudentId(student.id);
  const codingRanks = getCodingRanksByStudentId(student.id);
  const placements = getPlacementsByStudentId(student.id);
  const internships = getInternshipsByStudentId(student.id);
  const projects = getProjectsByStudentId(student.id);

  return (
    <div className="sp-page">
      <div className="sp-back-bar">
        <div className="container">
          <button className="sp-back-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={16} /> Back
          </button>
        </div>
      </div>

      <div className="sp-hero-banner">
        <div className="container">
          <div className="sp-hero-content">
            <div className="sp-avatar-wrapper">
              <img src={student.image} alt={student.name} className="sp-avatar" />
            </div>
            <div className="sp-hero-info">
              <h1 className="sp-name">{student.name}</h1>
              <p className="sp-student-id">Student ID: {student.studentId}</p>
              <div className="sp-meta-row">
                <span className="sp-meta-badge sp-meta-badge--dept">{student.department}</span>
                <span className="sp-meta-badge">{student.year}</span>
                <span className="sp-meta-badge">Batch {student.batch}</span>
              </div>
              <div className="sp-contact-row">
                <a href={`mailto:${student.email}`} className="sp-contact-item">
                  <Mail size={14} />{student.email}
                </a>
                <span className="sp-contact-item"><Phone size={14} />{student.phone}</span>
                <span className="sp-cgpa-badge">⭐ CGPA {student.cgpa}</span>
              </div>
              <div className="sp-hero-stats">
                <div className="sp-hero-stat"><span className="sp-hs-num">{achievements.length}</span><span className="sp-hs-label">Achievements</span></div>
                <div className="sp-hs-divider"/>
                <div className="sp-hero-stat"><span className="sp-hs-num">{certifications.length}</span><span className="sp-hs-label">Certs</span></div>
                <div className="sp-hs-divider"/>
                <div className="sp-hero-stat"><span className="sp-hs-num">{codingRanks.length}</span><span className="sp-hs-label">Platforms</span></div>
                <div className="sp-hs-divider"/>
                <div className="sp-hero-stat"><span className="sp-hs-num">{projects.length}</span><span className="sp-hs-label">Projects</span></div>
                <div className="sp-hs-divider"/>
                <div className="sp-hero-stat"><span className="sp-hs-num">{internships.length}</span><span className="sp-hs-label">Internships</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="sp-body">
        <div className="container">
          <div className="sp-layout">
            <aside className="sp-sidebar">
              {student.about && (
                <div className="sp-card">
                  <h3 className="sp-card-title">About</h3>
                  <p className="sp-about-text">{student.about}</p>
                </div>
              )}
              {student.skills?.length > 0 && (
                <div className="sp-card">
                  <h3 className="sp-card-title">Skills & Technologies</h3>
                  <div className="sp-skills-cloud">
                    {student.skills.map((skill, i) => <span key={i} className="sp-skill-badge">{skill}</span>)}
                  </div>
                </div>
              )}
              <div className="sp-card">
                <h3 className="sp-card-title">Education</h3>
                <div className="sp-edu-item">
                  <div className="sp-edu-degree">B.Tech — {student.department.split(' ').slice(0,3).join(' ')}</div>
                  <div className="sp-edu-college">SVREC — Sri Venkateswara University</div>
                  <div className="sp-edu-meta">{student.batch} · CGPA {student.cgpa}</div>
                </div>
              </div>
              <div className="sp-card">
                <h3 className="sp-card-title">Quick Stats</h3>
                <div className="sp-quick-stats">
                  <div className="sp-quick-stat"><span className="sp-qs-num">{achievements.length}</span><span className="sp-qs-label">Achievements</span></div>
                  <div className="sp-quick-stat"><span className="sp-qs-num">{certifications.length}</span><span className="sp-qs-label">Certifications</span></div>
                  <div className="sp-quick-stat"><span className="sp-qs-num">{codingRanks.length}</span><span className="sp-qs-label">Platforms</span></div>
                  <div className="sp-quick-stat"><span className="sp-qs-num">{internships.length}</span><span className="sp-qs-label">Internships</span></div>
                </div>
              </div>
            </aside>

            <main className="sp-main">
              {codingRanks.length > 0 && (
                <section className="sp-section">
                  <h2 className="sp-section-heading"><Code size={20} />Coding Profiles</h2>
                  <div className="sp-coding-grid">
                    {codingRanks.map((r) => (
                      <div key={r.id} className="sp-coding-card" style={{ borderTopColor: PLATFORM_COLORS[r.platform] || '#2563EB', borderTopWidth: '3px', borderTopStyle: 'solid' }}>
                        <div className="sp-coding-card-header">
                          <div className="sp-coding-platform-badge" style={{ background: PLATFORM_COLORS[r.platform] || '#2563EB' }}>
                            {r.platform.charAt(0)}
                          </div>
                          <div>
                            <div className="sp-coding-platform">{r.platform}</div>
                            <div className="sp-coding-username">@{r.username}</div>
                          </div>
                        </div>
                        <div className="sp-coding-stats">
                          <div className="sp-coding-stat"><span className="sp-cs-value">{r.problemsSolved}</span><span className="sp-cs-label">Problems</span></div>
                          <div className="sp-coding-stat"><span className="sp-cs-value sp-cs-value--blue">{r.rating}</span><span className="sp-cs-label">Rating</span></div>
                          <div className="sp-coding-stat"><span className="sp-cs-value sp-cs-value--gold">{r.rank}</span><span className="sp-cs-label">Rank</span></div>
                          <div className="sp-coding-stat"><span className="sp-cs-value">{r.percentile}</span><span className="sp-cs-label">Percentile</span></div>
                        </div>
                        <a href={r.profileLink} target="_blank" rel="noopener noreferrer" className="sp-coding-profile-link">
                          View {r.platform} Profile <ExternalLink size={13} />
                        </a>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {projects.length > 0 && (
                <section className="sp-section">
                  <h2 className="sp-section-heading"><ExternalLink size={20} />Projects</h2>
                  <div className="sp-projects-grid">
                    {projects.map((proj) => (
                      <div key={proj.id} className="sp-project-card">
                        <div className="sp-project-header">
                          <h4 className="sp-project-name">{proj.name}</h4>
                          <span className={`sp-project-status sp-project-status--${proj.status.toLowerCase().replace(' ','-')}`}>{proj.status}</span>
                        </div>
                        <p className="sp-project-desc">{proj.description}</p>
                        <div className="sp-project-techs">
                          {proj.technologies.map((t, i) => <span key={i} className="sp-project-tech">{t}</span>)}
                        </div>
                        <div className="sp-project-links">
                          {proj.githubUrl && <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="sp-project-link sp-project-link--github">GitHub →</a>}
                          {proj.liveUrl && <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="sp-project-link sp-project-link--live">Live Demo →</a>}
                          {!proj.githubUrl && !proj.liveUrl && <span className="sp-project-link sp-project-link--private">🔒 Private</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {achievements.length > 0 && (
                <section className="sp-section">
                  <h2 className="sp-section-heading"><Award size={20} />Achievements</h2>
                  <div className="sp-cards-grid">
                    {achievements.map((a) => (
                      <div key={a.id} className="sp-item-card">
                        <div className="sp-item-level-badge" data-level={a.level?.toLowerCase()}>{a.level}</div>
                        <h4 className="sp-item-title">{a.title}</h4>
                        <p className="sp-item-org">{a.organization}</p>
                        <span className="sp-item-date">{a.date}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {certifications.length > 0 && (
                <section className="sp-section">
                  <h2 className="sp-section-heading"><Star size={20} />Certifications</h2>
                  <div className="sp-cards-grid">
                    {certifications.map((c) => (
                      <div key={c.id} className="sp-item-card">
                        <h4 className="sp-item-title">{c.certificationName}</h4>
                        <p className="sp-item-org">{c.issuingOrganization}</p>
                        <span className="sp-item-date">{c.issueDate}</span>
                        {c.credentialId && <span className="sp-credential-id">ID: {c.credentialId}</span>}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {internships.length > 0 && (
                <section className="sp-section">
                  <h2 className="sp-section-heading"><Briefcase size={20} />Internships</h2>
                  <div className="sp-list-cards">
                    {internships.map((i) => (
                      <div key={i.id} className="sp-list-card">
                        <div className="sp-list-card-main">
                          <h4 className="sp-list-card-title">{i.role}</h4>
                          <p className="sp-list-card-sub">{i.company} · {i.location}</p>
                        </div>
                        <div className="sp-list-card-meta">
                          <span className="sp-list-card-date">{i.startDate} – {i.endDate}</span>
                          <span className="sp-list-card-badge">{i.internshipType}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {placements.length > 0 && (
                <section className="sp-section">
                  <h2 className="sp-section-heading"><Briefcase size={20} />Placement</h2>
                  <div className="sp-list-cards">
                    {placements.map((p) => (
                      <div key={p.id} className="sp-list-card sp-list-card--placement">
                        <div className="sp-list-card-main">
                          <h4 className="sp-list-card-title">{p.role}</h4>
                          <p className="sp-list-card-sub">{p.company} · {p.location}</p>
                        </div>
                        <div className="sp-list-card-meta">
                          <span className="sp-placement-package">{p.package}</span>
                          <span className="sp-list-card-badge">{p.offerType}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
