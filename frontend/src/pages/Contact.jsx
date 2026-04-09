import React from 'react';
import Navbar from '../components/Navbar';
import GlassCard from '../components/GlassCard';
import { 
    Phone, 
    MessageCircle, 
    MapPin, 
    Mail, 
    Clock, 
    Handshake, 
    Check, 
    Globe, 
    Edit3 
} from 'lucide-react';

export default function Contact() {
  return (
    <>
      <Navbar />

      <div className="contact-container">
          <div className="contact-header">
              <h1 className="page-title-with-icon">
                  Get in Touch <Phone size={40} />
              </h1>
              <p>We are here to support farmers and answer your questions. Whether you need help, have feedback, or want to collaborate, feel free to reach out to us anytime.</p>
          </div>

          <div className="contact-quick-actions">
              <a href="tel:+910000000000" className="btn-action btn-call" style={{display: 'inline-flex', alignItems: 'center', gap: '8px'}}>
                  <Phone size={20} /> Call Now
              </a>
              <a href="https://wa.me/910000000000" target="_blank" rel="noreferrer" className="btn-action btn-whatsapp" style={{display: 'inline-flex', alignItems: 'center', gap: '8px'}}>
                  <MessageCircle size={20} /> WhatsApp Us
              </a>
          </div>

          <div className="contact-content">
              <GlassCard className="contact-info-panel">
                  <section className="info-section">
                      <h2 style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                          <MapPin size={24} /> Contact Information
                      </h2>
                      <ul className="info-list" style={{marginTop: '15px'}}>
                          <li style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                              <Mail size={16} /> <strong>Email:</strong> <a href="mailto:support@kissanportal.com">support@kissanportal.com</a>
                          </li>
                          <li style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                              <Phone size={16} /> <strong>Phone:</strong> <a href="tel:+910000000000">+91 XXXXX XXXXX</a>
                          </li>
                          <li style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                              <MapPin size={16} /> <strong>Location:</strong> Punjab, India
                          </li>
                          <li style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                              <Clock size={16} /> <strong>Working Hours:</strong> Mon – Sat (9:00 AM – 6:00 PM)
                          </li>
                      </ul>
                  </section>

                  <section className="info-section" style={{marginTop: "20px"}}>
                      <h2 style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                          <Handshake size={24} /> Why Contact Us
                      </h2>
                      <ul className="info-list" style={{marginTop: '15px'}}>
                          <li style={{display: 'flex', alignItems: 'center', gap: '8px'}}><Check size={16} /> Get help using the platform</li>
                          <li style={{display: 'flex', alignItems: 'center', gap: '8px'}}><Check size={16} /> Ask about crop prices or listings</li>
                          <li style={{display: 'flex', alignItems: 'center', gap: '8px'}}><Check size={16} /> Report issues or bugs</li>
                          <li style={{display: 'flex', alignItems: 'center', gap: '8px'}}><Check size={16} /> Provide suggestions or feedback</li>
                          <li style={{display: 'flex', alignItems: 'center', gap: '8px'}}><Check size={16} /> Business or partnership inquiries</li>
                      </ul>
                  </section>

                  <section className="info-section" style={{marginTop: "20px"}}>
                      <h2 style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                          <Globe size={24} /> Follow Us
                      </h2>
                      <div className="social-links" style={{marginTop: '15px'}}>
                          <a href="#">Instagram</a>
                          <a href="#">Facebook</a>
                          <a href="#">WhatsApp</a>
                      </div>
                  </section>
              </GlassCard>

              <GlassCard className="contact-form-panel">
                  <h2 style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                      <Edit3 size={24} /> Send us a Message
                  </h2>
                  <p>Fill out the form below and our team will get back to you as soon as possible.</p>
                  
                  <form action="#" method="POST" className="vertical-form" style={{marginTop: "20px"}}>
                      <div className="input-group">
                          <label htmlFor="name">Name <span className="required">*</span></label>
                          <input type="text" id="name" name="name" required placeholder="Your full name" className="skeuo-input" />
                      </div>
                      
                      <div className="input-group">
                          <label htmlFor="email">Email <span className="required">*</span></label>
                          <input type="email" id="email" name="email" required placeholder="Your email address" className="skeuo-input" />
                      </div>
                      
                      <div className="input-group">
                          <label htmlFor="phone">Phone (optional)</label>
                          <input type="tel" id="phone" name="phone" placeholder="Your mobile number" className="skeuo-input" />
                      </div>
                      
                      <div className="input-group">
                          <label htmlFor="subject">Subject <span className="required">*</span></label>
                          <input type="text" id="subject" name="subject" required placeholder="Reason for contacting" className="skeuo-input" />
                      </div>
                      
                      <div className="input-group">
                          <label htmlFor="message">Message <span className="required">*</span></label>
                          <textarea id="message" name="message" rows="5" required placeholder="Write your message here..." className="skeuo-input"></textarea>
                      </div>
                      
                      <button type="submit" className="login-button skeuo-button">Submit Message</button>
                  </form>
              </GlassCard>
          </div>

          <div className="contact-footer">
              <p>We are committed to helping farmers succeed. Your questions and feedback help us improve and serve you better.</p>
          </div>
      </div>
    </>
  );
}
