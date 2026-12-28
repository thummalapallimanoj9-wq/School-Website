import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="hero-section" style={{ 
      position: 'relative', 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center',
      paddingTop: '80px',
      paddingBottom: '120px',
      overflow: 'hidden'
    }}>
      {/* Background Image Setup */}
      <div className="hero-bg" style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: 'url("https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1920")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: -2
      }} />
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(to right, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.6))',
        zIndex: -1
      }} />

      <div className="container animate-fade-in" style={{ zIndex: 1, color: 'white' }}>
        <div style={{ maxWidth: '800px' }}>
          <span style={{ 
            display: 'inline-block', 
            padding: '0.5rem 1rem', 
            backgroundColor: 'rgba(255,255,255,0.1)', 
            backdropFilter: 'blur(4px)',
            borderRadius: 'var(--radius-3xl)',
            marginTop: '1.5rem',
            marginBottom: '1.5rem',
            fontWeight: 600,
            color: 'var(--primary-200)',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            Welcome to AMS High School
          </span>
          <h1 style={{ 
            fontSize: 'clamp(3rem, 5vw, 5rem)', 
            color: 'white', 
            marginBottom: '1.5rem',
            lineHeight: 1.1
          }}>
            Shaping <span style={{ color: 'var(--accent-400)' }}>Bright Futures</span> Since 2017
          </h1>
          <p style={{ 
            fontSize: '1.25rem', 
            marginBottom: '2.5rem', 
            color: 'var(--gray-300)',
            maxWidth: '600px'
          }}>
            Providing quality education from Nursery to Class 10 with a focus on holistic development, modern facilities, and a safe learning environment.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#join" className="btn btn-accent" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
              Join Now <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
            </a>
            <a href="#contact" className="btn" style={{ 
              padding: '1rem 2rem', 
              fontSize: '1.125rem', 
              backgroundColor: 'rgba(255,255,255,0.1)', 
              color: 'white',
              backdropFilter: 'blur(4px)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: 'var(--radius-md)'
            }}>
              Contact Us <Phone size={20} style={{ marginLeft: '0.5rem' }} />
            </a>
          </div>
        </div>
      </div>
      
      {/* Decorative Wave at bottom */}
      <div style={{ position: 'absolute', bottom: -40, left: 0, right: 0, overflow: 'hidden', lineHeight: 0 }}>
        <svg viewBox="0 0 1440 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%', height: '180px' }}>
          <path d="M0 150C120 130 240 110 360 100C480 90 600 90 720 100C840 110 960 120 1080 125C1200 130 1320 125 1440 120V180H0V150Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
