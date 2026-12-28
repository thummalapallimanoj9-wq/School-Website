import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Parent of Class 5 Student',
    content: 'Great environment for children. The teachers are very attentive and the curriculum is well-balanced with extra-curricular activities.',
    rating: 5
  },
  {
    name: 'Rajesh Kumar',
    role: 'Parent of Class 8 Student',
    content: 'Excellent teaching staff. I have seen a significant improvement in my child\'s academic performance and overall confidence.',
    rating: 5
  },
  {
    name: 'Anita Reddy',
    role: 'Parent of Class 3 Student',
    content: 'Focus on discipline and growth is commendable. The school provides a safe and nurturing atmosphere which is very reassuring as a parent.',
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="section-padding bg-light">
      <div className="container">
        <div className="text-center">
          <h4 style={{ color: 'var(--primary-600)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Parent Feedback</h4>
          <h2 className="section-title">What Parents Say</h2>
          <p className="section-subtitle">Hear from the parents who have entrusted us with their children's future.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
          {testimonials.map((testimonial, index) => (
            <div key={index} style={{
              backgroundColor: 'white',
              padding: '2.5rem',
              borderRadius: 'var(--radius-xl)',
              boxShadow: 'var(--shadow-md)',
              position: 'relative'
            }}>
              <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1.5rem' }}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="var(--accent-500)" color="var(--accent-500)" />
                ))}
              </div>
              <p style={{ fontSize: '1.125rem', color: 'var(--text-main)', marginBottom: '2rem', fontStyle: 'italic' }}>"{testimonial.content}"</p>
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                <h4 style={{ margin: 0, fontSize: '1.125rem', color: 'var(--primary-900)' }}>{testimonial.name}</h4>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.875rem' }}>{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
