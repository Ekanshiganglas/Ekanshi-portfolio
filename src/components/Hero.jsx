import { useState, useEffect } from 'react';
import './Hero.css';

const roles = ['Full-Stack Developer', 'Problem Solver', 'AI/ML Enthusiast', 'Tech Explorer'];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && text === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timeout = setTimeout(() => {
        setText(currentRole.substring(0, isDeleting ? text.length - 1 : text.length + 1));
      }, isDeleting ? 40 : 80);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero">
      <div className="hero__bg">
        <div className="hero__orb hero__orb--1"></div>
        <div className="hero__orb hero__orb--2"></div>
        <div className="hero__orb hero__orb--3"></div>
        <div className="hero__grid"></div>
      </div>

      <div className="hero__content">
        <div className="hero__badge">
          <span className="hero__badge-dot"></span>
          Open to opportunities
        </div>

        <h1 className="hero__title">
          <span className="hero__title-line">Hi, I'm</span>
          <span className="hero__title-line hero__title-gradient">Ekanshi Ganglas</span>
        </h1>

        <p className="hero__subtitle">
          A <span className="hero__typed">{text}</span>
          <span className="hero__cursor"></span>
          <br />
          building smart web apps and intelligent systems that make an impact.
        </p>

        <div className="hero__actions">
          <a href="#projects" className="btn btn--primary" onClick={(e) => handleNavClick(e, '#projects')}>
            <span>View My Work</span>
            <span>→</span>
          </a>
          <a href="#contact" className="btn btn--outline" onClick={(e) => handleNavClick(e, '#contact')}>
            <span>Get In Touch</span>
          </a>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <span>Scroll</span>
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  );
}
