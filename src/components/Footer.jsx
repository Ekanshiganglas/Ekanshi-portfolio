import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer__container">
        <span className="footer__copy">
          © {new Date().getFullYear()} Ekanshi Ganglas
        </span>

        <button
          className="footer__back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          ↑
        </button>
      </div>
    </footer>
  );
}
