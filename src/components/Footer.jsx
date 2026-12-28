import React from 'react';
import { BookOpen } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--primary-950)', color: 'white', paddingTop: '5rem', paddingBottom: '2rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          
          {/* Brand & About */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <img src="/logo.png" alt="AMS High School Logo" style={{ height: '40px', width: '40px', objectFit: 'contain', borderRadius: '50%', backgroundColor: 'white', border: '2px solid var(--accent-500)' }} />
              <h2 style={{ fontSize: '1.5rem', margin: 0, color: 'white' }}>AMS High School</h2>
            </div>
            <p style={{ color: 'var(--primary-200)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Empowering students through holistic education and modern facilities since 2017. Shaping bright futures, one child at a time.
            </p>
            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem' }}>
              <a href="#" style={{ color: 'var(--primary-300)' }} onMouseOver={(e) => e.target.style.color = 'white'} onMouseOut={(e) => e.target.style.color = 'var(--primary-300)'}>Facebook</a>
              <a href="#" style={{ color: 'var(--primary-300)' }} onMouseOver={(e) => e.target.style.color = 'white'} onMouseOut={(e) => e.target.style.color = 'var(--primary-300)'}>Twitter</a>
              <a href="#" style={{ color: 'var(--primary-300)' }} onMouseOver={(e) => e.target.style.color = 'white'} onMouseOut={(e) => e.target.style.color = 'var(--primary-300)'}>Instagram</a>
              <a href="#" style={{ color: 'var(--primary-300)' }} onMouseOver={(e) => e.target.style.color = 'white'} onMouseOut={(e) => e.target.style.color = 'var(--primary-300)'}>LinkedIn</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'white' }}>Quick Links</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
              <li><a href="#home" style={{ color: 'var(--primary-200)' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-400)'} onMouseOut={(e) => e.target.style.color = 'var(--primary-200)'}>Home</a></li>
              <li><a href="#about" style={{ color: 'var(--primary-200)' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-400)'} onMouseOut={(e) => e.target.style.color = 'var(--primary-200)'}>About Us</a></li>
              <li><a href="#offerings" style={{ color: 'var(--primary-200)' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-400)'} onMouseOut={(e) => e.target.style.color = 'var(--primary-200)'}>Academics & Programs</a></li>
              <li><a href="#facilities" style={{ color: 'var(--primary-200)' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-400)'} onMouseOut={(e) => e.target.style.color = 'var(--primary-200)'}>Facilities</a></li>
              <li><a href="#blog" style={{ color: 'var(--primary-200)' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-400)'} onMouseOut={(e) => e.target.style.color = 'var(--primary-200)'}>Blog & Events</a></li>
              <li><a href="#contact" style={{ color: 'var(--primary-200)' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-400)'} onMouseOut={(e) => e.target.style.color = 'var(--primary-200)'}>Contact & Admissions</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'white' }}>Contact Info</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '1rem', color: 'var(--primary-200)' }}>
              <li>
                <strong>Address:</strong><br />
                PRAKASHAM PANTULA NAGAR,<br />
                Hyderabad, India – 500055
              </li>
              <li>
                <strong>Phone:</strong><br />
                +91 86862 02096
              </li>
              <li>
                <strong>Email:</strong><br />
                amsschool.kgn2017@gmail.com
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div style={{ 
          borderTop: '1px solid rgba(255,255,255,0.1)', 
          paddingTop: '2rem', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          color: 'var(--primary-300)',
          fontSize: '0.875rem'
        }}>
          <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} AMS High School. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" style={{ color: 'inherit' }}>Privacy Policy</a>
            <a href="#" style={{ color: 'inherit' }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
