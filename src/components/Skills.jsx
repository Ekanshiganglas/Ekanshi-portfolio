import { useEffect, useRef, useState } from 'react';
import './Skills.css';

const categories = [
  {
    id: 'frontend',
    icon: '🎨',
    title: 'Frontend',
    desc: 'Building beautiful, responsive interfaces',
    color: 'cyan',
    skills: [
      { name: 'HTML / CSS', level: 92 },
      { name: 'JavaScript', level: 88 },
      { name: 'React', level: 85 },
      { name: 'Responsive Design', level: 90 },
    ],
  },
  {
    id: 'backend',
    icon: '⚙️',
    title: 'Backend & APIs',
    desc: 'Scalable servers and RESTful services',
    color: 'purple',
    skills: [
      { name: 'Flask', level: 88 },
      { name: 'FastAPI', level: 82 },
      { name: 'REST APIs', level: 90 },
      { name: 'Python', level: 92 },
    ],
  },
  {
    id: 'tools',
    icon: '🤖',
    title: 'AI / ML',
    desc: 'Intelligent systems and data science',
    color: 'pink',
    skills: [
      { name: 'Random Forest / SVM', level: 85 },
      { name: 'LangChain / LangGraph', level: 78 },
      { name: 'NumPy / Pandas', level: 88 },
      { name: 'Scikit-learn', level: 82 },
    ],
  },
];

const techTags = [
  'HTML', 'CSS', 'JavaScript', 'React', 'Python', 'Flask',
  'FastAPI', 'REST APIs', 'NumPy', 'Pandas', 'Scikit-learn',
  'Random Forest', 'SVM', 'LangChain', 'LangGraph',
  'Git', 'GitHub', 'VS Code',
];

export default function Skills() {
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            entry.target.querySelectorAll('.reveal').forEach((el) => {
              el.classList.add('revealed');
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`skills section ${revealed ? 'skills--revealed' : ''}`}
      id="skills"
      ref={sectionRef}
    >
      <div className="section__container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
          <span className="section__label">My Skills</span>
          <h2 className="section__title">Technologies I <span className="gradient-text">Work With</span></h2>
          <p className="section__description" style={{ margin: '0 auto' }}>
            From frontend interfaces to AI models — a growing toolkit for building smart solutions.
          </p>
        </div>

        <div className="skills__categories">
          {categories.map((cat, catIndex) => (
            <div
              key={cat.id}
              className={`skills__category glass-card reveal reveal-delay-${catIndex + 1} skills__category--${cat.id}`}
            >
              <span className="skills__category-icon">{cat.icon}</span>
              <h3 className="skills__category-title">{cat.title}</h3>
              <p className="skills__category-desc">{cat.desc}</p>
              <div className="skills__list">
                {cat.skills.map((skill) => (
                  <div className="skills__item" key={skill.name}>
                    <div className="skills__item-info">
                      <span className="skills__item-name">{skill.name}</span>
                    </div>
                    <div className="skills__item-bar">
                      <div
                        className={`skills__item-fill skills__item-fill--${cat.color}`}
                        style={{ '--fill-width': `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills__bottom reveal reveal-delay-4">
          <div className="skills__tech-tags">
            {techTags.map((tag) => (
              <span className="skills__tech-tag" key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
