import { useState, useEffect, useRef } from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'HireFlow',
    desc: 'An intelligent resume shortlisting and hiring platform that streamlines the recruitment process with automated candidate evaluation and ranking.',
    tags: ['Python', 'Flask', 'AI/ML'],
    category: 'fullstack',
    emoji: '📋',
    code: 'https://github.com/Ekanshiganglas',
  },
  {
    id: 2,
    title: 'Disease Prediction System',
    desc: 'ML-powered health diagnostic tool using Random Forest and SVM algorithms to predict diseases based on patient symptoms and medical data.',
    tags: ['Python', 'Scikit-learn', 'Flask'],
    category: 'ai',
    emoji: '🏥',
    code: 'https://github.com/Ekanshiganglas',
  },
  {
    id: 3,
    title: 'Quick Web Dictionary',
    desc: 'A fast, responsive web app for instant word lookups with definitions, pronunciations, synonyms, and examples — all in a clean UI.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    category: 'frontend',
    emoji: '📖',
    code: 'https://github.com/Ekanshiganglas',
  },
  {
    id: 4,
    title: 'More on GitHub',
    desc: 'Explore all my projects, experiments, and open-source contributions on my GitHub profile. Always building something new!',
    tags: ['React', 'Python', 'FastAPI'],
    category: 'fullstack',
    emoji: '🚀',
    code: 'https://github.com/Ekanshiganglas',
  },
];

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Full Stack', value: 'fullstack' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'AI / ML', value: 'ai' },
];

export default function Projects() {
  const [active, setActive] = useState('all');
  const sectionRef = useRef(null);

  const filtered = active === 'all' ? projects : projects.filter((p) => p.category === active);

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
    <section className="projects section" id="projects" ref={sectionRef}>
      <div className="section__container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
          <span className="section__label">My Work</span>
          <h2 className="section__title">Featured <span className="gradient-text">Projects</span></h2>
          <p className="section__description" style={{ margin: '0 auto' }}>
            A selection of projects showcasing my skills in full-stack development and AI/ML.
          </p>
        </div>

        <div className="projects__filters reveal reveal-delay-1">
          {filters.map((f) => (
            <button
              key={f.value}
              className={`projects__filter ${active === f.value ? 'projects__filter--active' : ''}`}
              onClick={() => setActive(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="projects__grid">
          {filtered.map((project, i) => (
            <div key={project.id} className={`project-card reveal reveal-delay-${Math.min(i + 1, 5)}`}>
              <div className="project-card__image">
                <div className="project-card__placeholder">{project.emoji}</div>
                <div className="project-card__overlay">
                  <a href={project.code} target="_blank" rel="noopener noreferrer" className="project-card__overlay-btn project-card__overlay-btn--primary">
                    Source Code
                  </a>
                </div>
              </div>
              <div className="project-card__body">
                <div className="project-card__tags">
                  {project.tags.map((tag) => (
                    <span className="project-card__tag" key={tag}>{tag}</span>
                  ))}
                </div>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
