import { useState, useEffect } from 'react';
import DevLiftLogo from './DevLiftLogo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      // Close mobile menu first
      setMobileMenuOpen(false);
      // Smooth scroll to the target
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__container">
        {/* Logo */}
        <a href="#hero" className="navbar__logo" onClick={(e) => handleLinkClick(e, 'hero')}>
          <DevLiftLogo size={42} showTagline />
        </a>

        {/* Desktop Navigation Links */}
        <div className="navbar__links">
          <a href="#hero" className="navbar__link" onClick={(e) => handleLinkClick(e, 'hero')}>
            Home
          </a>
          <a href="#services" className="navbar__link" onClick={(e) => handleLinkClick(e, 'services')}>
            Service
          </a>
          <a href="#projects" className="navbar__link" onClick={(e) => handleLinkClick(e, 'projects')}>
            Projects
          </a>
          <a href="#contact" className="navbar__link" onClick={(e) => handleLinkClick(e, 'contact')}>
            Contact Us
          </a>
          <a href="#faq" className="navbar__link" onClick={(e) => handleLinkClick(e, 'faq')}>
            FAQ
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`navbar__hamburger ${mobileMenuOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          <span className="navbar__hamburger-bar"></span>
          <span className="navbar__hamburger-bar"></span>
          <span className="navbar__hamburger-bar"></span>
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      <div className={`navbar__mobile-panel ${mobileMenuOpen ? 'navbar__mobile-panel--open' : ''}`}>
        <a href="#hero" className="navbar__mobile-link" onClick={(e) => handleLinkClick(e, 'hero')}>
          Home
        </a>
        <a href="#services" className="navbar__mobile-link" onClick={(e) => handleLinkClick(e, 'services')}>
          Service
        </a>
        <a href="#projects" className="navbar__mobile-link" onClick={(e) => handleLinkClick(e, 'projects')}>
          Projects
        </a>
        <a href="#contact" className="navbar__mobile-link" onClick={(e) => handleLinkClick(e, 'contact')}>
          Contact Us
        </a>
        <a href="#faq" className="navbar__mobile-link" onClick={(e) => handleLinkClick(e, 'faq')}>
          FAQ
        </a>
      </div>
    </nav>
  );
}
