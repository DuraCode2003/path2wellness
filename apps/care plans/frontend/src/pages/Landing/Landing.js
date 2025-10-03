import React from 'react';
import { Link } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
  return (
    <div className="landing-page">
      {/* Navigation Header */}
      <nav className="landing-nav">
        <div className="nav-container">
          <div className="nav-brand">
            <span className="brand-icon">💜</span>
            <span className="brand-text">Path2Wellness</span>
          </div>
          <div className="nav-links">
            <a href="#features" className="nav-link">Features</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>
          <Link to="/login" className="btn btn-primary nav-cta">
            Get Started →
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Your Health, <span className="text-gradient">Our Priority</span>
            </h1>
            <p className="hero-subtitle">
              Comprehensive healthcare management system connecting patients, doctors, and 
              administrators in a seamless digital experience powered by AI.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary btn-hero">
                Get Started Today →
              </Link>
              <Link to="/login" className="btn btn-secondary btn-hero">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="features-container">
          <div className="section-header">
            <h2 className="section-title">Complete Healthcare Ecosystem</h2>
            <p className="section-subtitle">
              Everything you need for modern healthcare management
            </p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3 className="feature-title">Patient Management</h3>
              <p className="feature-description">
                Comprehensive patient profiles with medical history, care plans, and progress tracking.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🩺</div>
              <h3 className="feature-title">Care Planning</h3>
              <p className="feature-description">
                Create detailed care plans with prescriptions, follow-ups, and lifestyle recommendations.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3 className="feature-title">Secure & Compliant</h3>
              <p className="feature-description">
                HIPAA-compliant security with role-based access control and audit trails.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3 className="feature-title">Analytics Dashboard</h3>
              <p className="feature-description">
                Real-time insights and reporting for better healthcare decision making.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3 className="feature-title">Mobile Friendly</h3>
              <p className="feature-description">
                Responsive design that works seamlessly across all devices and platforms.
              </p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3 className="feature-title">AI-Powered</h3>
              <p className="feature-description">
                Smart recommendations and automated workflows to enhance care quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Transform Healthcare?</h2>
            <p className="cta-subtitle">
              Join thousands of healthcare professionals using Path2Wellness
            </p>
            <div className="cta-actions">
              <Link to="/register" className="btn btn-primary btn-lg">
                Start Free Trial
              </Link>
              <Link to="/login" className="btn btn-outline btn-lg">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="brand-icon">💜</span>
              <span className="brand-text">Path2Wellness</span>
            </div>
            <div className="footer-links">
              <a href="#privacy" className="footer-link">Privacy Policy</a>
              <a href="#terms" className="footer-link">Terms of Service</a>
              <a href="#support" className="footer-link">Support</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Path2Wellness. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
