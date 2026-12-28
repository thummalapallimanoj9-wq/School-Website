import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Our Programs', href: '#offerings' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'white',
      backdropFilter: isScrolled ? 'blur(10px)' : 'none',
      boxShadow: isScrolled ? 'var(--shadow-sm)' : 'none',
      transition: 'all 0.3s ease',
      padding: '1rem 0'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <img src="/logo.png" alt="AMS High School Logo" style={{ height: '50px', width: '50px', objectFit: 'contain', borderRadius: '50%', backgroundColor: 'white', border: '2px solid var(--primary-600)' }} />
          <div>
            <h1 style={{ fontSize: '1.25rem', margin: 0, color: 'var(--primary-900)', fontWeight: 'bold' }}>AMS High School</h1>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>Estd. 2017</p>
          </div>
        </a>

        {/* Desktop Nav */}
        <div style={{ display: 'none' }} className="desktop-nav">
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} style={{ fontWeight: 500, color: 'var(--text-main)' }} onMouseOver={(e) => e.target.style.color = 'var(--primary-600)'} onMouseOut={(e) => e.target.style.color = 'var(--text-main)'}>
                {link.name}
              </a>
            ))}
            <a href="#join" className="btn btn-primary" style={{ padding: '0.5rem 1.25rem' }}>Join Now</a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="mobile-toggle" style={{ display: 'block' }}>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} style={{ color: 'var(--text-main)' }}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, backgroundColor: 'white', padding: '1rem', boxShadow: 'var(--shadow-md)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)} style={{ padding: '0.5rem', fontWeight: 500, borderBottom: '1px solid var(--border)' }}>
              {link.name}
            </a>
          ))}
          <a href="#join" className="btn btn-primary" style={{ textAlign: 'center' }} onClick={() => setIsMobileMenuOpen(false)}>Join Now</a>
        </div>
      )}
      
      <style dangerouslySetInnerHTML={{__html: `
        @media (min-width: 768px) {
          .desktop-nav { display: block !important; }
          .mobile-toggle { display: none !important; }
        }
      `}} />
    </nav>
  );
};

export default Navbar;
