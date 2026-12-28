import React from 'react';
import { Target, Lightbulb, Users, CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          
          {/* Image Side */}
          <div style={{ position: 'relative' }}>
            <div style={{ 
              position: 'absolute', 
              top: '-1rem', left: '-1rem', bottom: '1rem', right: '1rem', 
              backgroundColor: 'var(--primary-100)', 
              borderRadius: 'var(--radius-2xl)',
              zIndex: -1
            }} />
            <div style={{ overflow: 'hidden', borderRadius: 'var(--radius-2xl)' }}>
              <img 
                src="/school photo.png" 
                alt="School photo" 
                style={{ borderRadius: 'var(--radius-2xl)', boxShadow: 'var(--shadow-xl)', width: '100%', objectFit: 'cover', height: '400px', transition: 'transform 0.5s ease' }} 
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />
            </div>
            
            <div style={{
              position: 'absolute',
              bottom: '-2rem',
              right: '-1rem',
              backgroundColor: 'white',
              padding: '1.5rem',
              borderRadius: 'var(--radius-xl)',
              boxShadow: 'var(--shadow-lg)',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <div style={{ backgroundColor: 'var(--accent-100)', padding: '1rem', borderRadius: '50%', color: 'var(--accent-600)' }}>
                <CheckCircle size={32} />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary-900)' }}>State Board</h4>
                <p style={{ margin: 0, color: 'var(--text-muted)' }}>Affiliated Education</p>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <h4 style={{ color: 'var(--primary-600)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>About Us</h4>
            <h2 className="section-title">Nurturing Excellence, Fostering Growth</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '1.125rem' }}>
              Located in the heart of Prakasham Pantula Nagar, Hyderabad, AMS High School has been a beacon of learning since 2017. We are committed to providing a transformative educational experience for students from Nursery to Class 10.
            </p>

            <div style={{ display: 'grid', gap: '1.5rem', marginTop: '2rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flexShrink: 0, backgroundColor: 'var(--primary-50)', padding: '1rem', borderRadius: 'var(--radius-lg)', color: 'var(--primary-600)' }}>
                  <Target size={28} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Our Mission</h3>
                  <p style={{ color: 'var(--text-muted)', margin: 0 }}>To empower students with the knowledge, skills, and values required to thrive in a dynamic world, nurturing their academic and personal growth.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flexShrink: 0, backgroundColor: 'var(--primary-50)', padding: '1rem', borderRadius: 'var(--radius-lg)', color: 'var(--primary-600)' }}>
                  <Lightbulb size={28} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Our Vision</h3>
                  <p style={{ color: 'var(--text-muted)', margin: 0 }}>To be a premier institution recognized for academic excellence, innovative teaching, and shaping responsible global citizens.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
