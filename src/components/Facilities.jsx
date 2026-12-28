import React from 'react';
import { Microscope, Monitor, Book, Bus } from 'lucide-react';

const facilities = [
  {
    title: 'Computer Lab',
    description: 'Latest systems with internet access.',
    image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=900'
  },
  {
    title: 'Library',
    description: 'Vast collection of books and resources.',
    image: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=900'
  },
  {
    title: 'Transport',
    description: 'Safe and reliable bus service.',
    image: '/transport.png'
  }
];

const Facilities = () => {
  return (
    <section id="facilities" className="section-padding bg-light">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start' }}>

          <div>
            <h4 style={{ color: 'var(--primary-600)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>World Class Setup</h4>
            <h2 className="section-title">Modern Facilities</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.125rem' }}>
              We provide state-of-the-art infrastructure to ensure that our students have access to the best resources for their educational journey.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              {facilities.map((f, i) => (
                <div key={i} style={{ backgroundColor: 'white', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)' }}>
                  {f.image ? (
                    <div style={{ height: '140px', overflow: 'hidden' }}>
                      <img src={f.image} alt={f.title} style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
                    </div>
                  ) : null}
                  <div style={{ padding: '1rem 1.25rem' }}>
                    <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>{f.title}</h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', margin: 0 }}>{f.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div style={{ position: 'relative' }}>
            <div style={{ 
              position: 'absolute', 
              top: '1rem', right: '-1rem', bottom: '-1rem', left: '1rem', 
              backgroundColor: 'var(--accent-400)', 
              borderRadius: 'var(--radius-2xl)',
              zIndex: -1
            }} />
            <div style={{ overflow: 'hidden', borderRadius: 'var(--radius-2xl)' }}>
              <img 
                src="/Modern facilities.png" 
                alt="Modern facilities" 
                style={{ borderRadius: 'var(--radius-2xl)', boxShadow: 'var(--shadow-xl)', width: '100%', height: '500px', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Facilities;
