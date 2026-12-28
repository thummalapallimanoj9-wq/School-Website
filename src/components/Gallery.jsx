import React from 'react';

const Gallery = () => {
  return (
    <section className="section-padding bg-light">
      <div className="container">
        <div className="text-center">
          <h4 style={{ color: 'var(--primary-600)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Our Campus</h4>
          <h2 className="section-title">Life at AMS</h2>
          <p className="section-subtitle">Glimpses of our vibrant school life, modern infrastructure, and energetic students.</p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '1.5rem',
          marginTop: '3rem'
        }}>
          {/* Main Building */}
          <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', height: '300px', boxShadow: 'var(--shadow-md)' }}>
            <img 
              src="/school_building.png" 
              alt="School Building" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            />
          </div>
          
          {/* Playground */}
          <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', height: '300px', boxShadow: 'var(--shadow-md)' }}>
            <img 
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=1200" 
              alt="Children playing in playground" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            />
          </div>

          {/* Classroom Placeholder */}
          <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', height: '300px', boxShadow: 'var(--shadow-md)' }}>
            <img 
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800" 
              alt="Classroom" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
