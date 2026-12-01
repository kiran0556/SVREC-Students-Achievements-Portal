import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Search, ChevronRight } from 'lucide-react';
import { studentDirectory } from '../data/mockData';
import PageHeader from '../components/PageHeader';
import './StudentsDirectory.css';

const YEARS = ['All Years', 'Final Year', 'Pre-Final Year', 'Third Year', 'Second Year'];
const BRANCHES = ['All Branches', 'CSE', 'ECE', 'IT', 'ME'];

const StudentsDirectory = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('All Years');
  const [selectedBranch, setSelectedBranch] = useState('All Branches');

  const filtered = studentDirectory.filter((s) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.technologies.some((t) => t.toLowerCase().includes(q));
    const matchesYear = selectedYear === 'All Years' || s.year === selectedYear;
    const matchesBranch = selectedBranch === 'All Branches' || s.branch === selectedBranch;
    return matchesSearch && matchesYear && matchesBranch;
  });

  return (
    <div className="students-directory-page">
      <PageHeader
        badgeIcon={Users}
        badgeText="Student Community"
        title="Students Directory"
        subtitle={"Browse and search through our talented\nstudent community by name or technology"}
      />

      <div className="sd-content">
        <div className="container">
          <div className="sd-section-header-bar">
            <h2 className="sd-section-heading">All Students</h2>
            <p className="sd-section-desc">Browse the complete student community directory</p>
          </div>
          <div className="sd-filter-toolbar">
            <div className="sd-filters">
              <div className="sd-search-wrapper">
                <Search size={17} className="sd-search-icon" aria-hidden="true" />
                <input
                  type="text"
                  className="sd-search-input"
                  placeholder="Search by student name or technology..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search students"
                />
              </div>
              <div className="sd-filter-selects">
                <select className="sd-select" value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} aria-label="Filter by year">
                  {YEARS.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
                <select className="sd-select" value={selectedBranch} onChange={(e) => setSelectedBranch(e.target.value)} aria-label="Filter by branch">
                  {BRANCHES.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
                <button
                  className={`sd-clear-btn${!searchQuery && selectedYear === 'All Years' && selectedBranch === 'All Branches' ? ' sd-clear-btn--hidden' : ''}`}
                  onClick={() => { setSearchQuery(''); setSelectedYear('All Years'); setSelectedBranch('All Branches'); }}
                  aria-label="Clear all filters"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          <p className="sd-results-count">
            {filtered.length === 0
              ? 'No students found matching your search.'
              : <><span className="sd-results-badge">{filtered.length}</span> student{filtered.length !== 1 ? 's' : ''} found</>
            }
          </p>

          <div className="sd-grid">
            {filtered.map((student) => (
              <div key={student.id} className="sd-card">
                <div className="sd-card-avatar">
                  <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=1e3a8a&color=fff&size=80&bold=true`}
                    alt={student.name}
                    width={52}
                    height={52}
                    loading="lazy"
                  />
                </div>
                <div className="sd-card-info">
                  <h3 className="sd-card-name">{student.name}</h3>
                  <p className="sd-card-meta">{student.branch} · {student.year}</p>
                  <div className="sd-card-tags">
                    {student.technologies.map((tech) => (
                      <span key={tech} className="sd-tag">{tech}</span>
                    ))}
                  </div>
                </div>
                <div className="sd-card-action">
                  {student.profileId ? (
                    <Link to={`/student-profile/${student.profileId}`} className="sd-profile-link" aria-label={`View profile of ${student.name}`}>
                      View Profile <ChevronRight size={14} />
                    </Link>
                  ) : (
                    <span className="sd-no-profile">Coming Soon</span>
                  )}
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="sd-empty">No students match your search. Try a different name or technology.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentsDirectory;
