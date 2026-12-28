import React from 'react';
import { Quote } from 'lucide-react';

const Principal = () => {
  return (
    <section className="section-padding">
      <div className="container">
        <div style={{ 
          backgroundColor: 'var(--primary-900)', 
          borderRadius: 'var(--radius-2xl)', 
          overflow: 'hidden',
          display: 'flex',
          flexWrap: 'wrap'
        }}>
          {/* Image Side */}
          <div style={{ flex: '1 1 400px', minHeight: '400px', position: 'relative' }}>
            <img 
              src="/principal photo.png" 
              alt="Principal Syed Imran" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} 
            />
          </div>

          {/* Content Side */}
          <div style={{ flex: '1 1 500px', padding: '4rem', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Quote size={48} color="var(--accent-500)" style={{ marginBottom: '2rem', opacity: 0.5 }} />
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'white' }}>Principal's Message</h2>
            <p style={{ fontSize: '1.125rem', lineHeight: 1.8, marginBottom: '2rem', color: 'var(--primary-100)' }}>
              "Education is not merely about accumulating facts; it is about preparation for life itself. At AMS High School, we focus on fostering critical thinking, compassion, and resilience in every child. Our goal is to create an environment where students feel inspired to explore their potential and become leaders of tomorrow."
            </p>
            <div>
              <h3 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--accent-400)' }}>Syed Imran</h3>
              <p style={{ margin: 0, color: 'var(--primary-200)' }}>Principal, AMS High School</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Principal;
