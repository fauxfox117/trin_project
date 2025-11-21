import React, { useState } from "react";
import { Menu, X, Mail, Instagram } from "lucide-react";
import "./App.css";

export default function PrivateChefMockup() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="chef-container">
      {/* Navigation */}
      <nav className="chef-nav">
        <div className="chef-nav-content">
          <div className="chef-logo">
            <div className="chef-logo-icon"></div>
            <div className="chef-logo-text">TRINITY</div>
          </div>

          {/* Desktop Menu */}
          <div className="chef-desktop-menu">
            <a href="#home" className="chef-nav-link">
              HOME
              <span className="chef-nav-underline"></span>
            </a>
            <a href="#about" className="chef-nav-link">
              PHILOSOPHY
              <span className="chef-nav-underline"></span>
            </a>
            <a href="#services" className="chef-nav-link">
              SERVICES
              <span className="chef-nav-underline"></span>
            </a>
            <a href="#contact" className="chef-cta-button">
              INQUIRE
            </a>
          </div>

          <button
            className="chef-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="chef-mobile-menu">
            <div className="chef-mobile-menu-content">
              <a href="#home" className="chef-mobile-link">
                HOME
              </a>
              <a href="#about" className="chef-mobile-link">
                PHILOSOPHY
              </a>
              <a href="#services" className="chef-mobile-link">
                SERVICES
              </a>
              <a href="#contact" className="chef-mobile-link">
                INQUIRE
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="chef-hero">
        <div className="chef-hero-bg-element chef-hero-bg-1"></div>
        <div className="chef-hero-bg-element chef-hero-bg-2"></div>

        <div className="chef-hero-content">
          <div className="chef-hero-grid">
            {/* Left side - Text */}
            <div className="chef-hero-text">
              <div className="chef-hero-text-content">
                <div className="chef-hero-intro">
                  <div className="chef-hero-line"></div>
                  <span className="chef-hero-subtitle">
                    PRIVATE CHEF ATLANTA
                  </span>
                </div>

                <div className="chef-hero-title-section">
                  <h1 className="chef-hero-title">TRINITY</h1>
                  <div className="chef-hero-bg-letter">T</div>
                </div>

                <div className="chef-hero-tagline-section">
                  <p className="chef-hero-tagline">
                    Where culinary art meets
                    <br />
                    uncompromising taste
                  </p>
                  <div className="chef-hero-accent-line"></div>
                </div>
              </div>

              <div className="chef-hero-actions">
                <button className="chef-hero-cta">
                  <span className="chef-hero-cta-text">BOOK EXPERIENCE</span>
                  <div className="chef-hero-cta-overlay"></div>
                </button>
                <a href="#" className="chef-hero-portfolio">
                  VIEW PORTFOLIO
                  <span className="chef-hero-arrow">→</span>
                </a>
              </div>

              <div className="chef-hero-stats">
                <div className="chef-stat">
                  <div className="chef-stat-number">5+</div>
                  <div className="chef-stat-label">YEARS</div>
                </div>
                <div className="chef-stat">
                  <div className="chef-stat-number"></div>
                  <div className="chef-stat-label"></div>
                </div>
                <div className="chef-stat">
                  <div className="chef-stat-number">50+</div>
                  <div className="chef-stat-label">EVENTS</div>
                </div>
              </div>
            </div>

            {/* Right side - Image */}
            <div className="chef-hero-image">
              <div className="chef-hero-image-container">
                <div className="chef-hero-image-main">
                  <div className="chef-hero-image-overlay"></div>
                  <div className="chef-hero-image-placeholder">
                    [Chef Trinity portrait
                    <br />
                    Film photography aesthetic]
                  </div>
                  <div className="chef-hero-image-gradient"></div>
                </div>
                <div className="chef-hero-image-accent-1"></div>
                <div className="chef-hero-image-accent-2"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Vertical text */}
        <div className="chef-hero-vertical-text">
          CURATED EXPERIENCES • ATLANTA
        </div>
      </section>

      {/* Statement Section */}
      <section className="chef-statement">
        <div className="chef-statement-bg"></div>

        <div className="chef-statement-content">
          <div className="chef-statement-text">
            <div className="chef-statement-header">
              <div className="chef-statement-label">MANIFESTO</div>
              <h2 className="chef-statement-title-1">Normal is</h2>
              <div className="chef-statement-title-2-container">
                <h2 className="chef-statement-title-2">OVERRATED</h2>
                <div className="chef-statement-title-underline"></div>
              </div>
            </div>

            <div className="chef-statement-quote-section">
              <p className="chef-statement-quote">
                "I don't believe in ordinary dining. Every plate is a statement,
                every meal is an experience, every moment is intentional."
              </p>
              <p className="chef-statement-attribution">
                — Trinity, Chef & Culinary Artist
              </p>
            </div>
          </div>
        </div>

        <div className="chef-statement-scroll-indicator">
          <div className="chef-statement-scroll-line"></div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="chef-services">
        <div className="chef-services-content">
          <div className="chef-services-header">
            <div className="chef-services-intro">
              <div>
                <div className="chef-services-label">OFFERINGS</div>
                <h2 className="chef-services-title">
                  Bespoke
                  <br />
                  <span className="chef-services-title-accent">
                    Experiences
                  </span>
                </h2>
              </div>
              <div className="chef-services-line"></div>
              <p className="chef-services-description">
                No two events are the same. Each menu is crafted from scratch,
                tailored to your vision, dietary needs, and the energy of your
                gathering.
              </p>
            </div>

            <div className="chef-services-hero-image">
              <div className="chef-services-hero-overlay"></div>
              <div className="chef-services-hero-placeholder">
                [Signature dish styling]
              </div>
            </div>
          </div>

          <div className="chef-services-grid">
            <div className="chef-service-card">
              <div className="chef-service-accent chef-service-accent-rose"></div>
              <div className="chef-service-content">
                <div className="chef-service-number">01</div>
                <h3 className="chef-service-title">INTIMATE DINNERS</h3>
                <p className="chef-service-description">
                  Multi-course tasting menus for 2-12 guests. Your home becomes
                  a private restaurant.
                </p>
                <a href="#" className="chef-service-link">
                  EXPLORE
                  <span className="chef-service-arrow">→</span>
                </a>
              </div>
            </div>

            <div className="chef-service-card">
              <div className="chef-service-accent chef-service-accent-amber"></div>
              <div className="chef-service-content">
                <div className="chef-service-number">02</div>
                <h3 className="chef-service-title">EVENT CURATION</h3>
                <p className="chef-service-description">
                  Weddings, corporate events, celebrations. Full-service menu
                  design and execution.
                </p>
                <a href="#" className="chef-service-link">
                  EXPLORE
                  <span className="chef-service-arrow">→</span>
                </a>
              </div>
            </div>

            <div className="chef-service-card">
              <div className="chef-service-accent chef-service-accent-dark"></div>
              <div className="chef-service-content">
                <div className="chef-service-number">03</div>
                <h3 className="chef-service-title">LIFESTYLE PREP</h3>
                <p className="chef-service-description">
                  Weekly meal preparation for busy professionals who refuse to
                  compromise on quality.
                </p>
                <a href="#" className="chef-service-link">
                  EXPLORE
                  <span className="chef-service-arrow">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Showcase */}
      <section className="chef-portfolio">
        <div className="chef-portfolio-content">
          <div className="chef-portfolio-header">
            <div>
              <div className="chef-portfolio-label">RECENT WORK</div>
              <h2 className="chef-portfolio-title">Portfolio</h2>
            </div>
            <a href="#" className="chef-portfolio-view-all">
              VIEW ALL →
            </a>
          </div>

          <div className="chef-portfolio-grid">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="chef-portfolio-item">
                <div className="chef-portfolio-image">
                  <div className="chef-portfolio-image-overlay"></div>
                  <div className="chef-portfolio-image-placeholder">
                    [Event {i}]
                  </div>
                  <div className="chef-portfolio-image-hover"></div>
                </div>
                <div className="chef-portfolio-caption">PROJECT {i} • 2024</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="chef-about">
        <div className="chef-about-content">
          <div className="chef-about-grid">
            <div className="chef-about-sidebar">
              <div className="chef-about-intro">
                <div>
                  <div className="chef-about-label">THE ARTIST</div>
                  <h2 className="chef-about-title">
                    Meet
                    <br />
                    <span className="chef-about-title-accent">Trinity</span>
                  </h2>
                </div>

                <div className="chef-about-image">
                  <div className="chef-about-image-overlay"></div>
                  <div className="chef-about-image-placeholder">
                    [Trinity portrait
                    <br />
                    B&W film aesthetic]
                  </div>
                  <div className="chef-about-image-border"></div>
                </div>
              </div>
            </div>

            <div className="chef-about-text">
              <p className="chef-about-lead">
                5 years. Kitchens across the Southeast. But the real work? It
                started when I walked away from all of that.
              </p>

              <p className="chef-about-paragraph">
                I didn't want to cook for accolades anymore. I wanted to cook
                for people—real moments, real connections, real emotions around
                a table.
              </p>

              <p className="chef-about-paragraph">
                Every dish I create is personal. I don't believe in trends or
                shortcuts. Just honest ingredients, bold flavors, and the kind
                of care that makes people remember a meal years later.
              </p>

              <div className="chef-about-credentials">
                <div className="chef-about-credential">
                  <span className="chef-about-credential-label">Featured:</span>{" "}
                  Better Homes & Gardens, MKR, Kitchen Nightmares, Australian
                  Pork
                </div>
                <div className="chef-about-credential">
                  <span className="chef-about-credential-label">Trained:</span>{" "}
                  Le Bernardin NYC, The Ledbury London, L'Arpège Paris
                </div>
              </div>

              <a href="#" className="chef-about-link">
                READ FULL STORY
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="chef-contact">
        <div className="chef-contact-bg"></div>
        <div className="chef-contact-bg-element"></div>

        <div className="chef-contact-content">
          <div className="chef-contact-text">
            <div>
              <div className="chef-contact-label">LET'S CONNECT</div>
              <h2 className="chef-contact-title">
                Ready to create
                <span className="chef-contact-title-accent">
                  something extraordinary?
                </span>
              </h2>
            </div>

            <p className="chef-contact-description">
              Book a complimentary consultation. We'll discuss your vision,
              dietary preferences, and create a custom experience that exceeds
              expectations.
            </p>

            <div className="chef-contact-actions">
              <button className="chef-contact-cta">
                <span className="chef-contact-cta-content">
                  <Mail size={16} />
                  BOOK CONSULTATION
                </span>
                <div className="chef-contact-cta-bg"></div>
                <span className="chef-contact-cta-hover">
                  <Mail size={16} />
                  BOOK CONSULTATION
                </span>
              </button>

              <a href="#" className="chef-contact-social">
                <Instagram size={16} />
                @CHEFTRINITY
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="chef-footer">
        <div className="chef-footer-content">
          <div className="chef-footer-sections">
            {/* Animated text ticker */}
            <div className="chef-footer-ticker">
              <div className="chef-footer-ticker-text">
                CHEF TRINITY • ATLANTA • PRIVATE CHEF • BESPOKE EXPERIENCES •
                CHEF TRINITY • ATLANTA • PRIVATE CHEF • BESPOKE EXPERIENCES •
                CHEF TRINITY • ATLANTA •
              </div>
            </div>

            <div className="chef-footer-grid">
              <div className="chef-footer-brand">
                <div className="chef-footer-logo">
                  <div className="chef-footer-logo-icon"></div>
                  <div className="chef-footer-logo-text">TRINITY</div>
                </div>
                <p className="chef-footer-description">
                  Michelin-trained private chef specializing in bespoke culinary
                  experiences across Atlanta.
                </p>
              </div>

              <div className="chef-footer-nav">
                <div className="chef-footer-nav-title">NAVIGATION</div>
                <div className="chef-footer-nav-links">
                  <a href="#" className="chef-footer-link">
                    Home
                  </a>
                  <a href="#" className="chef-footer-link">
                    Philosophy
                  </a>
                  <a href="#" className="chef-footer-link">
                    Services
                  </a>
                  <a href="#" className="chef-footer-link">
                    Portfolio
                  </a>
                  <a href="#" className="chef-footer-link">
                    Contact
                  </a>
                </div>
              </div>

              <div className="chef-footer-connect">
                <div className="chef-footer-connect-title">CONNECT</div>
                <div className="chef-footer-connect-links">
                  <a href="#" className="chef-footer-link">
                    Instagram
                  </a>
                  <a href="#" className="chef-footer-link">
                    Email
                  </a>
                  <a href="#" className="chef-footer-link">
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div className="chef-footer-bottom">
              <div className="chef-footer-copyright">
                © 2024 Chef Trinity. All rights reserved.
              </div>
              <div className="chef-footer-legal">
                <a href="#" className="chef-footer-legal-link">
                  Privacy
                </a>
                <a href="#" className="chef-footer-legal-link">
                  Terms
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
