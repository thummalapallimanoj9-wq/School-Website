import React from 'react';
import { BookOpen, Palette, Trophy } from 'lucide-react';

const offerings = [
  {
    icon: <BookOpen size={40} />,
    title: 'Academic Curriculum',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=900',
    description: 'We follow the State Board syllabus with an interactive and practical approach to learning, ensuring strong foundational knowledge.',
    items: ['Nursery to Class 10', 'Interactive Smart Classes', 'Continuous Assessments', 'Remedial Classes']
  },
  {
    icon: <Palette size={40} />,
    title: 'Co-curricular Activities',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=900',
    description: 'Fostering creativity and critical thinking through various clubs and activities designed to hone individual talents.',
    items: ['Arts & Crafts', 'Debate & Elocution', 'Science Exhibitions', 'Cultural Events']
  },
  {
    icon: <Trophy size={40} />,
    title: 'Sports & Athletics',
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=900',
    description: 'Promoting physical fitness, teamwork, and discipline through a comprehensive sports program.',
    items: ['Cricket & Football', 'Indoor Games', 'Annual Sports Meet', 'Yoga & Meditation']
  }
];

const Offerings = () => {
  return (
    <section id="offerings" className="section-padding">
      <div className="container">
        <div className="text-center">
          <h4 style={{ color: 'var(--primary-600)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>What We Offer</h4>
          <h2 className="section-title">Comprehensive Learning Experience</h2>
          <p className="section-subtitle">A balanced mix of academics, arts, and sports to nurture every aspect of a child's development.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
          {offerings.map((offering, index) => (
            <div key={index} style={{
              backgroundColor: 'white',
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              border: '1px solid var(--border)'
            }}>
              <div style={{ height: '180px', overflow: 'hidden' }}>
                <img src={offering.image} alt={offering.title} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', margin: '0 0 0.5rem 0' }}>{offering.title}</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>{offering.description}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {offering.items.map((item, i) => (
                    <li key={i} style={{ 
                      padding: '0.5rem 0', 
                      borderBottom: i !== offering.items.length - 1 ? '1px solid var(--border)' : 'none',
                      color: 'var(--primary-900)',
                      fontWeight: 500,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-500)' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Offerings;
