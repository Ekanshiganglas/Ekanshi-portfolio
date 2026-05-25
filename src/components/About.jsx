import { useEffect, useRef } from 'react';
import './About.css';

const roles = [
  { icon: '💻', title: 'Full Stack Developer' },
  { icon: '🧠', title: 'Problem Solver' },
  { icon: '🌍', title: 'Open Source Contributor' },
];

const stats = [
  { number: '300+', label: 'LeetCode Problems' },
  { number: '2027', label: 'Graduating' },
  { number: '4+', label: 'Projects Built' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => {
              el.classList.add('revealed');
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about section" id="about" ref={sectionRef}>
      <div className="section__container">
        <div className="about__layout">
          {/* Left — Role boxes */}
          <div className="about__left reveal">
            {roles.map((role, i) => (
              <div className="about__role-box" key={i}>
                <span className="about__role-icon">{role.icon}</span>
                <span className="about__role-title">{role.title}</span>
              </div>
            ))}

            <div className="about__actions">
              <a href="#contact" className="btn btn--primary" onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                Let's Connect
              </a>
              <a href="https://github.com/Ekanshiganglas" target="_blank" rel="noopener noreferrer" className="btn btn--outline">
                GitHub ↗
              </a>
            </div>
          </div>

          {/* Right — About text + stats below */}
          <div className="about__right">
            <div className="reveal">
              <span className="section__label">About Me</span>
              <h2 className="section__title">Turning Ideas Into<br /><span className="gradient-text">Digital Reality</span></h2>
            </div>

            <p className="about__text reveal reveal-delay-1">
              I'm <strong>Ekanshi Ganglas</strong> — a developer who doesn't just write code, but crafts
              experiences. Currently pursuing Computer Science at <strong>MPEC, Kanpur</strong>, I've
              built a mindset that thrives at the intersection of <strong>engineering and creativity</strong>.
            </p>

            <p className="about__text reveal reveal-delay-2">
              Whether it's architecting a full-stack application from scratch or training an ML model
              to predict outcomes, I bring the same obsession for <strong>clean design, scalable systems,
              and meaningful impact</strong>. Every project I build is a step toward solving problems
              that truly matter.
            </p>

            <p className="about__text reveal reveal-delay-3">
              As a <strong>GSSoC open-source contributor</strong> and <strong>5-Star HackerRank coder</strong>,
              I believe in growing through community, competition, and relentless curiosity.
              I don't just keep up with technology — <strong>I push it forward</strong>.
            </p>

            {/* Stats row below paragraphs */}
            <div className="about__stats reveal reveal-delay-4">
              {stats.map((stat, i) => (
                <div className="about__stat" key={i}>
                  <span className="about__stat-number">{stat.number}</span>
                  <span className="about__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
