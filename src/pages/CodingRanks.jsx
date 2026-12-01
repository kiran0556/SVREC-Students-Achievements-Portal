import { useState, useRef } from 'react';
import { Code2, ExternalLink } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { codingPlatforms, codingRanks } from '../data/mockData';
import './CodingRanks.css';

const CodingRanks = () => {
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const studentListRef = useRef(null);

  const handlePlatformClick = (platform) => {
    setSelectedPlatform(platform);
    setTimeout(() => {
      studentListRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const platformStudents = selectedPlatform
    ? codingRanks.filter(
        (r) => r.platform.toLowerCase() === selectedPlatform.name.toLowerCase()
      )
    : [];

  return (
    <div className="coding-ranks-page">
      <PageHeader
        badgeIcon={Code2}
        badgeText="Competitive Programming"
        title="Coding Ranks"
        subtitle={"Top performers across LeetCode, Codeforces,\nCodeChef and more"}
      />

      <div className="cr-content">
        <div className="container">

          <div className="cr-section-header">
            <h2 className="cr-section-title">Coding Platforms</h2>
            <p className="cr-section-sub">Click a platform to view student rankings</p>
          </div>

          {/* Platform Cards */}
          <div className="cr-platforms-grid">
            {codingPlatforms.map((platform) => {
              const count = codingRanks.filter(
                (r) => r.platform.toLowerCase() === platform.name.toLowerCase()
              ).length;
              return (
                <button
                  key={platform.id}
                  className={`cr-platform-card ${selectedPlatform?.id === platform.id ? 'selected' : ''}`}
                  onClick={() => handlePlatformClick(platform)}
                  aria-pressed={selectedPlatform?.id === platform.id}
                >
                  <div style={{ height: '4px', background: platform.brandColor, width: '100%', flexShrink: 0 }} />
                  <div className="cr-platform-card-inner">
                    <div className="cr-platform-logo" style={{ background: platform.brandColor }}>
                      {platform.logoText}
                    </div>
                    <h3 className="cr-platform-name">{platform.name}</h3>
                    <p className="cr-platform-desc">{platform.description}</p>
                  </div>
                  <div className="cr-platform-footer">
                    <span className="cr-platform-count">{count} student{count !== 1 ? 's' : ''}</span>
                  </div>
                  {selectedPlatform?.id === platform.id && (
                    <span className="cr-selected-tick" aria-hidden="true">✓</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Students Panel */}
          <div ref={studentListRef} className="cr-students-panel">
            {!selectedPlatform ? (
              <div className="cr-students-empty">
                <Code2 size={36} className="cr-empty-icon" />
                <p>Select a platform above to view student rankings</p>
              </div>
            ) : platformStudents.length === 0 ? (
              <div className="cr-students-empty">
                <p>No student records found for {selectedPlatform.name}.</p>
              </div>
            ) : (
              <div className="cr-students-table" key={selectedPlatform.id}>
                <div className="cr-table-header">
                  <div
                    className="cr-table-logo"
                    style={{ background: selectedPlatform.brandColor }}
                  >
                    {selectedPlatform.logoText}
                  </div>
                  <div>
                    <h3 className="cr-table-title">{selectedPlatform.name} Rankings</h3>
                    <p className="cr-table-subtitle">Top student performance on {selectedPlatform.name}</p>
                  </div>
                </div>

                <div className="cr-table-cols cr-table-row--header">
                  <span>#</span>
                  <span>Student</span>
                  <span>Username</span>
                  <span>Problems</span>
                  <span>Rating</span>
                  <span>Rank</span>
                  <span>Percentile</span>
                  <span>Profile</span>
                </div>

                {platformStudents.map((student, idx) => (
                  <div key={student.id} className="cr-table-row">
                    {/* Desktop grid columns: # | name | username | problems | rating | rank | percentile | link */}
                    {/* Mobile shows: name-cell | problems-cell | link-cell (always horizontal) */}
                    <span className="cr-row-num">{String(idx + 1).padStart(2, '0')}</span>

                    {/* NAME — always visible, mobile: labeled cell */}
                    <span className="cr-row-name">
                      <span className="cr-cell-label">Name</span>
                      <span className="cr-cell-value">{student.studentName}</span>
                    </span>

                    <span className="cr-row-username">@{student.username}</span>

                    {/* PROBLEMS — always visible */}
                    <span className="cr-row-stat cr-col-problems">
                      <span className="cr-cell-label">Problems</span>
                      <span className="cr-cell-value">{student.problemsSolved}</span>
                    </span>

                    <span className="cr-row-stat cr-row-stat--blue cr-col-rating">
                      <span className="cr-cell-label">Rating</span>
                      <span className="cr-cell-value">{student.rating}</span>
                    </span>

                    <span className="cr-row-rank cr-col-rank">{student.rank}</span>
                    <span className="cr-row-stat cr-col-percentile">{student.percentile}</span>

                    {/* LINK — always visible */}
                    <a
                      href={student.profileLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cr-row-link cr-col-link"
                      aria-label={`View ${student.studentName}'s ${selectedPlatform.name} profile`}
                    >
                      <span className="cr-cell-label">Link</span>
                      <span className="cr-cell-value cr-link-text">Profile <ExternalLink size={12} /></span>
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default CodingRanks;
