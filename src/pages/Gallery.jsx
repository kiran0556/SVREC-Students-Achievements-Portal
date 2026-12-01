import { gallery } from '../data/mockData';
import { Camera } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import './Gallery.css';

const Gallery = () => {
  return (
    <div className="gallery-page">
      <PageHeader
        badgeIcon={Camera}
        badgeText="Memorable Moments"
        title="Achievement Gallery"
        subtitle={"Capturing the proud moments and\nmilestones of our students"}
      />

      <section className="gallery-content section">
        <div className="container">
          <div className="gallery-grid">
            {gallery.map((item) => (
              <div key={item.id} className="gallery-item">
                <div className="gallery-image-wrapper">
                  <img src={item.image} alt={item.title} className="gallery-image" loading="lazy" />
                  <div className="gallery-overlay">
                    <div className="gallery-overlay-content">
                      <span className="gallery-category">{item.category}</span>
                      <h3 className="gallery-title">{item.title}</h3>
                      <p className="gallery-date">{item.date}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
