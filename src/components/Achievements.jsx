import { useEffect, useRef } from 'react';
import './Achievements.css';

const achievements = [
  {
    icon: '🏆',
    title: '2nd Runner-Up — Hackathon 2.0',
    desc: 'Secured 2nd runner-up position in a competitive hackathon, demonstrating rapid problem-solving and teamwork.',
    badge: 'Competition',
    color: 'gold',
  },
  {
    icon: '🌍',
    title: 'Open Source Contributor — GSSoC',
    desc: 'Active open-source contributor in GirlScript Summer of Code, collaborating with developers worldwide on impactful projects.',
    badge: 'Open Source',
    color: 'purple',
  },
  {
    icon: '🧩',
    title: '300+ LeetCode Problems Solved',
    desc: 'Consistently solving Data Structures & Algorithms problems, strengthening problem-solving skills across multiple domains.',
    badge: 'Problem Solving',
    color: 'cyan',
  },
  {
    icon: '⭐',
    title: '5-Star HackerRank — Python & Problem Solving',
    desc: 'Earned Golden Badge with 5-star rating in Python and Problem Solving on HackerRank.',
    badge: 'Coding',
    color: 'gold',
  },
  {
    icon: '📜',
    title: 'NPTEL — Joy of Computing Using Python',
    desc: 'Completed NPTEL certified course on computational thinking and Python programming fundamentals.',
    badge: 'Certification',
    color: 'green',
  },
  {
    icon: '📊',
    title: 'IBM — Data Visualisation Using Python',
    desc: 'Certified by IBM in data visualization techniques using Python libraries for effective data storytelling.',
    badge: 'Certification',
    color: 'cyan',
  },
];

export default function Achievements() {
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
    <section className="achievements section" id="achievements" ref={sectionRef}>
      <div className="section__container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
          <span className="section__label">Achievements</span>
          <h2 className="section__title">Milestones & <span className="gradient-text">Recognitions</span></h2>
          <p className="section__description" style={{ margin: '0 auto' }}>
            Key accomplishments that reflect my dedication to learning and competitive growth.
          </p>
        </div>

        <div className="achievements__grid">
          {achievements.map((item, i) => (
            <div
              key={i}
              className={`achievement-card achievement-card--${item.color} reveal reveal-delay-${Math.min(i + 1, 5)}`}
            >
              <span className="achievement-card__icon">{item.icon}</span>
              <h3 className="achievement-card__title">{item.title}</h3>
              <p className="achievement-card__desc">{item.desc}</p>
              <span className={`achievement-card__badge achievement-card__badge--${item.color}`}>
                {item.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
