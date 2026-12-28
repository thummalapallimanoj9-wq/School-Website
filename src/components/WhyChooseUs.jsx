import React from 'react';
import { BookOpen, Users, Shield, HeartPulse } from 'lucide-react';

const features = [
  {
    icon: <BookOpen size={32} />,
    title: 'Quality Education',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=900',
    description: 'A robust curriculum designed to challenge and inspire students, ensuring they achieve their highest academic potential.'
  },
  {
    icon: <Users size={32} />,
    title: 'Experienced Faculty',
    image: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&q=80&w=900',
    description: 'Dedicated and qualified teachers who are passionate about guiding and mentoring every individual student.'
  },
  {
    icon: <Shield size={32} />,
    title: 'Safe Campus',
    image: 'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&q=80&w=900',
    description: 'A secure and nurturing environment where students feel safe, respected, and encouraged to express themselves.'
  },
  {
    icon: <HeartPulse size={32} />,
    title: 'Holistic Development',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=900',
    description: 'Balancing academics with sports, arts, and character building to develop well-rounded personalities.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-light">
      <div className="container">
        <div className="text-center">
          <h4 style={{ color: 'var(--primary-600)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Why Choose Us</h4>
          <h2 className="section-title">The AMS Advantage</h2>
          <p className="section-subtitle">We believe in providing an environment where every child can discover their true potential.</p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '2rem',
          marginTop: '3rem'
        }}>
          {features.map((feature, index) => (
            <div key={index} style={{
              backgroundColor: 'white',
              padding: '2rem',
              borderRadius: 'var(--radius-xl)',
              boxShadow: 'var(--shadow-sm)',
              transition: 'all 0.3s ease',
              border: '1px solid var(--border)',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = 'var(--shadow-md)';
              e.currentTarget.style.borderColor = 'var(--primary-200)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              e.currentTarget.style.borderColor = 'var(--border)';
            }}
            >
              <div style={{ height: '140px', overflow: 'hidden', borderRadius: 'var(--radius-lg)', marginBottom: '1rem' }}>
                <img src={feature.image} alt={feature.title} style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--primary-900)' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
