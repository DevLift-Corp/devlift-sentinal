import DevLiftLogo from './DevLiftLogo';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer__brand">
        <DevLiftLogo size={48} className="devlift-logo--lg" />
      </div>
      <p className="footer__text">
        &copy; 2026 DevLift. All rights reserved.
      </p>
      <p className="footer__tagline">ELEVATE. BUILD. SCALE.</p>
      <div className="footer__links">
        <a href="mailto:contactdevlift@gmail.com" className="footer__link">
          contactdevlift@gmail.com
        </a>
        <a
          href="https://github.com/DevLift-Corp"
          className="footer__link"
          target="_blank"
          rel="noopener noreferrer"
        >
          github.com/DevLift-Corp
        </a>
        <a
          href="https://devlift-sentinal-psi.vercel.app/"
          className="footer__link"
          target="_blank"
          rel="noopener noreferrer"
        >
          Live Site
        </a>
      </div>
    </footer>
  );
}
