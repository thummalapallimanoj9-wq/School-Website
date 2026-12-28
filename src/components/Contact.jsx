import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

const WHATSAPP_NUMBER = '918686202096';
const Contact = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required.';
    const normalizedPhone = phone.replace(/\s|-/g, '');
    const phonePattern = /^(\+?\d{10,15})$/;
    if (!normalizedPhone) {
      newErrors.phone = 'Phone number is required.';
    } else if (!phonePattern.test(normalizedPhone)) {
      newErrors.phone = 'Please enter a valid phone number.';
    }
    if (!message.trim()) newErrors.message = 'Message is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const createWhatsAppUrl = () => {
    const text = `New Contact Form Submission\n\nName: ${name.trim()}\nPhone: ${phone.trim()}\nMessage: ${message.trim()}`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const url = createWhatsAppUrl();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
          
          {/* Contact Info */}
          <div>
            <h4 style={{ color: 'var(--primary-600)', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Get in Touch</h4>
            <h2 className="section-title">Contact Us</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.125rem' }}>
              We'd love to hear from you. Reach out to us for admissions, queries, or just to say hello.
            </p>

            <div style={{ display: 'grid', gap: '2rem' }}>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ backgroundColor: 'var(--primary-50)', padding: '1rem', borderRadius: '50%', color: 'var(--primary-600)' }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--primary-900)' }}>Visit Us</h4>
                  <p style={{ color: 'var(--text-muted)', margin: 0, lineHeight: 1.6 }}>
                    AMS High School,<br />
                    PRAKASHAM PANTULA NAGAR,<br />
                    Hyderabad, India – 500055
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ backgroundColor: 'var(--primary-50)', padding: '1rem', borderRadius: '50%', color: 'var(--primary-600)' }}>
                  <Phone size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--primary-900)' }}>Call Us</h4>
                  <p style={{ color: 'var(--text-muted)', margin: 0 }}>+91 86862 02096</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <div style={{ backgroundColor: 'var(--primary-50)', padding: '1rem', borderRadius: '50%', color: 'var(--primary-600)' }}>
                  <Mail size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--primary-900)' }}>Email Us</h4>
                  <p style={{ color: 'var(--text-muted)', margin: 0 }}>amsschool.kgn2017@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div id="join" style={{ 
            backgroundColor: 'white', 
            padding: '3rem', 
            borderRadius: 'var(--radius-2xl)', 
            boxShadow: 'var(--shadow-xl)',
            border: '1px solid var(--border)'
          }}>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: 'var(--primary-900)' }}>Admissions Inquiry</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Fill out the form below and we will get back to you shortly.</p>
            
            <form style={{ display: 'grid', gap: '1.5rem' }} onSubmit={handleSubmit} noValidate>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', border: `1px solid ${errors.name ? '#dc2626' : 'var(--border)'}`, outline: 'none' }}
                />
                {errors.name && <p className="form-error">{errors.name}</p>}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 00000 00000"
                  style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', border: `1px solid ${errors.phone ? '#dc2626' : 'var(--border)'}`, outline: 'none' }}
                />
                {errors.phone && <p className="form-error">{errors.phone}</p>}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>Message</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you?"
                  style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', border: `1px solid ${errors.message ? '#dc2626' : 'var(--border)'}`, outline: 'none', resize: 'vertical' }}
                />
                {errors.message && <p className="form-error">{errors.message}</p>}
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', marginTop: '0.5rem' }}>
                Send Message <Send size={18} style={{ marginLeft: '0.5rem' }} />
              </button>
            </form>
          </div>

        </div>

        {/* Map */}
        <div style={{ marginTop: '4rem', borderRadius: 'var(--radius-2xl)', overflow: 'hidden', height: '400px', boxShadow: 'var(--shadow-md)' }}>
          <iframe 
            src="https://maps.google.com/maps?q=PRAKASHAM%20PANTULA%20NAGAR%2C%20Hyderabad%2C%20India%20500055&z=16&output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="School Location Map"
          />
        </div>
      </div>

      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello AMS High School, I would like to chat with you.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
      >
        <span>WhatsApp Chat</span>
      </a>
    </section>
  );
};

export default Contact;
