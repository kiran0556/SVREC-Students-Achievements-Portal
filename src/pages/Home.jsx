import Hero from '../components/Hero';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      
      {/* Additional home page sections can be added here */}
      <section className="home-info-section">
        <div className="container">
          <div className="info-content">
            <h2 className="section-heading">
              A dedicated platform to showcase the achievements,<br />
              certifications, coding ranks, placements, internships<br />
              and much more of our talented students.
            </h2>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
