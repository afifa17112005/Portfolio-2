import { motion } from 'framer-motion';
import { 
  MapPin, 
  GraduationCap, 
  Calendar, 
  Briefcase, 
  ChevronRight,
  TrendingUp
} from 'lucide-react';

interface Milestone {
  id: string;
  type: 'experience' | 'education';
  roleOrDegree: string;
  companyOrInstitution: string;
  majorOrSub?: string;
  dateString: string;
  location: string;
  outcomeBadge: {
    label: string;
    colorClass: string;
    icon: string;
  };
  highlights: string[];
  skills: string[];
}

const MILESTONES: Milestone[] = [
  {
    id: 'freelancer',
    type: 'experience',
    roleOrDegree: 'Freelancer (Web Developer)',
    companyOrInstitution: 'Independent Client Projects',
    dateString: '2025 - Present',
    location: 'Remote',
    outcomeBadge: {
      label: 'Client Project Submitted',
      colorClass: 'bg-yellow',
      icon: '💼'
    },
    highlights: [
      'Designed and built the Emara Interiors website (emarainteriors.vercel.app) as a freelance project and submitted it to the client.',
      'Partnered directly with the client to understand business goals, visual identity, and user experience requirements.',
      'Delivered a responsive, production-ready web application deployed on Vercel with clean navigation and modern UI.'
    ],
    skills: ['React', 'Vercel', 'Communication', 'Figma']
  },
  {
    id: 'infosys-intern',
    type: 'experience',
    roleOrDegree: 'AI Intern',
    companyOrInstitution: 'Infosys Springboard',
    dateString: 'Nov 2025 - Jan 2026',
    location: 'Virtual / Remote',
    outcomeBadge: {
      label: '35% Latency Reduction',
      colorClass: 'bg-green',
      icon: '⚡'
    },
    highlights: [
      'Architected high-fidelity web interfaces using React, optimizing component trees and local caching.',
      'Designed and integrated secure, normalized backend APIs with RESTful routing and token authentication.',
      'Slashed DOM rendering latency and API load times by 35% through modular lazy loading and query tuning.',
      'Spearheaded full-stack schema design, normalizations, and database container integrations.'
    ],
    skills: ['React', 'Node.js', 'Express', 'REST APIs', 'SQL']
  },
  {
    id: 'marketing-intern',
    type: 'experience',
    roleOrDegree: 'Digital Marketing Intern',
    companyOrInstitution: 'Myna Seva Foundation (AICTE)',
    dateString: 'Sept 2025 - Oct 2025',
    location: 'Remote Outreach',
    outcomeBadge: {
      label: '45% Engagement Growth',
      colorClass: 'bg-pink',
      icon: '📈'
    },
    highlights: [
      'Orchestrated data-driven campaigns and outreach under AICTE-sponsored community programs.',
      'Boosted digital reach and user engagement by 45% using analytics tools and conversion optimization.',
      'A/B tested campaign banners, landing pages, and email copy to optimize conversion ratios.',
      'Designed behavioral analytics workflows to understand community outreach bottlenecks.'
    ],
    skills: ['Data Analytics', 'Figma']
  },
  {
    id: 'ds-intern',
    type: 'experience',
    roleOrDegree: 'AI & Data Science Intern',
    companyOrInstitution: 'Arjun Vision Tech',
    dateString: 'Jan 2025 - Feb 2025',
    location: 'Chennai, TN',
    outcomeBadge: {
      label: '40% Faster Deployments',
      colorClass: 'bg-blue',
      icon: '🚀'
    },
    highlights: [
      'Engineered scalable data pre-processing and pipeline pipelines for machine learning modeling.',
      'Designed normalized database structures, optimizing queries for massive, high-dimensional datasets.',
      'Integrated reliable, modular payment and third-party APIs into clean product deployments.',
      'Configured automated CI/CD workflows, decreasing deployment delivery cycles by 40%.'
    ],
    skills: ['Machine Learning', 'Python', 'REST APIs', 'Git', 'GitHub']
  },
  {
    id: 'college',
    type: 'education',
    roleOrDegree: 'Bachelor of Engineering (B.E. / B.Tech)',
    companyOrInstitution: 'Undergraduate College',
    majorOrSub: 'Computer Science & Engineering',
    dateString: '2023 - Present',
    location: 'On-Campus Studies',
    outcomeBadge: {
      label: '3rd Year CSE Undergrad',
      colorClass: 'bg-yellow',
      icon: '🎓'
    },
    highlights: [
      'Strengthening core fundamentals in Data Structures & Algorithms, Operating Systems, and Object-Oriented Programming.',
      'Specializing in Data Analytics & Applied AI, leveraging SQL and Python for modeling and analytics use-cases.',
      'Active participant in technical community events, building full-stack and machine learning applications.'
    ],
    skills: ['SQL', 'Machine Learning', 'Python', 'React', 'Data Analytics', 'Java']
  },
  {
    id: 'school',
    type: 'education',
    roleOrDegree: 'Senior Secondary Education (Class XII)',
    companyOrInstitution: 'High School',
    majorOrSub: 'Science Stream (Physics, Chemistry & Math)',
    dateString: '2021 - 2023',
    location: 'High School Board',
    outcomeBadge: {
      label: 'Science Stream (PCM)',
      colorClass: 'bg-purple',
      icon: '🔬'
    },
    highlights: [
      'Developed rigorous analytical skills in quantitative mathematics, calculus, physics, and logical reasoning.',
      'Prepared a strong foundation in mathematics and critical thinking for future engineering studies.'
    ],
    skills: ['Python', 'SQL']
  }
];

const Journey = () => {
  // Handle skill tag click -> navigate to Skills and highlight
  const handleSkillClick = (e: React.MouseEvent, skillName: string) => {
    e.stopPropagation();
    
    // 1. Dispatch navigate event to scroll to skills
    window.dispatchEvent(new CustomEvent('custom:navigate', { detail: '#skills' }));
    
    // 2. Select and highlight skill chip
    setTimeout(() => {
      const chips = Array.from(document.querySelectorAll('#skills-section .neo-box'));
      const targetChip = chips.find(c => {
        const text = c.textContent?.trim().replace('★', '').trim();
        return text && text.toLowerCase() === skillName.toLowerCase();
      });
      if (targetChip) {
        (targetChip as HTMLElement).click();
        targetChip.classList.add('highlight-flash');
        setTimeout(() => {
          targetChip.classList.remove('highlight-flash');
        }, 3000);
      }
    }, 600);
  };

  return (
    <section id="journey" className="container" style={{ padding: '4rem 0' }}>
      <style>{`
        .timeline-container {
          position: relative;
          margin-top: 3rem;
          padding-left: 20px;
        }
        @media (min-width: 768px) {
          .timeline-container {
            padding-left: 40px;
          }
        }
        .timeline-track-line {
          position: absolute;
          left: 17px;
          top: 10px;
          bottom: 30px;
          width: 4px;
          background-color: var(--black);
          z-index: 1;
        }
        @media (min-width: 768px) {
          .timeline-track-line {
            left: 27px;
          }
        }
        .timeline-item {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 3rem;
          position: relative;
          align-items: stretch;
        }
        @media (min-width: 768px) {
          .timeline-item {
            gap: 2.5rem;
          }
        }
        .timeline-node-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 2;
          flex-shrink: 0;
        }
        .timeline-node-badge {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 3px solid var(--black);
          box-shadow: 2px 2px 0px var(--black);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        @media (min-width: 768px) {
          .timeline-node-badge {
            width: 58px;
            height: 58px;
            box-shadow: 3px 3px 0px var(--black);
          }
        }
        .timeline-item:hover .timeline-node-badge {
          transform: scale(1.1);
          box-shadow: 4px 4px 0px var(--black);
        }
        .timeline-card-wrapper {
          flex: 1;
        }
        .timeline-bullet-item {
          display: flex;
          gap: 0.65rem;
          margin-bottom: 0.45rem;
          font-size: 0.9rem;
          line-height: 1.5;
          color: #334155;
        }
        .timeline-bullet-marker {
          color: var(--black);
          font-weight: 900;
          font-size: 0.85rem;
          margin-top: 0.1rem;
        }
      `}</style>

      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="neo-box bg-pink" style={{
          textAlign: 'center',
          padding: '1.2rem',
          marginBottom: '2.5rem',
          fontSize: '2.2rem',
          display: 'block',
          width: '100%',
          boxSizing: 'border-box',
          letterSpacing: '-0.5px'
        }}>
        Professional & Academic Journey
      </motion.h2>

      {/* Recruiter Quick Pitch Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="neo-box bg-white"
        style={{ 
          padding: '1.75rem 2rem', 
          marginBottom: '3rem', 
          display: 'flex', 
          gap: '1.5rem', 
          alignItems: 'center', 
          flexWrap: 'wrap', 
          border: '3px solid var(--black)', 
          boxShadow: '6px 6px 0px var(--black)' 
        }}
      >
        <div className="neo-box bg-green" style={{ 
          width: '52px', 
          height: '52px', 
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          flexShrink: 0, 
          boxShadow: '3px 3px 0px var(--black)', 
          fontSize: '1.4rem' 
        }}>
          ⚡
        </div>
        <div style={{ flex: 1, minWidth: '280px' }}>
          <h3 style={{ margin: '0 0 0.3rem 0', fontSize: '1.2rem', fontWeight: '900', color: 'var(--black)' }}>Recruiter Quick Pitch</h3>
          <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.6', color: '#334155' }}>
            Computer Science undergrad and Freelancer with hands-on experience in full-stack dev (Infosys Springboard), AI & Data Science (Arjun Vision Tech), growth analytics, and client web delivery. Specialized in high-performance React APIs, SQL optimization, and automated pipelines, delivering measurable results like <strong>35% latency reduction</strong> and <strong>40% faster deployment cycles</strong>.
          </p>
        </div>
      </motion.div>

      {/* Explanatory details */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', fontWeight: 'bold', opacity: 0.8, justifyContent: 'center', marginBottom: '2rem' }}>
        <TrendingUp size={16} />
        <span>A chronicle of my professional work experiences, core accomplishments, and academic history.</span>
      </div>

      {/* Chronological Timeline Container */}
      <div className="timeline-container">
        {/* Track Line */}
        <div className="timeline-track-line" />

        {/* Milestones Loop */}
        {MILESTONES.map((milestone) => {
          const isExperience = milestone.type === 'experience';
          const nodeColorClass = isExperience ? 'bg-blue' : 'bg-purple';

          return (
            <div key={milestone.id} className="timeline-item">
              
              {/* Circular timeline node */}
              <div className="timeline-node-wrapper">
                <div className={`timeline-node-badge ${nodeColorClass}`}>
                  {isExperience ? <Briefcase size={20} color="var(--black)" /> : <GraduationCap size={20} color="var(--black)" />}
                </div>
              </div>

              {/* Milestone Card */}
              <div className="timeline-card-wrapper">
                <motion.div
                  className="neo-box bg-white"
                  style={{
                    padding: '1.5rem',
                    border: '3px solid var(--black)',
                    borderRadius: '8px',
                    boxShadow: '4px 4px 0px var(--black)',
                    backgroundColor: 'var(--white)'
                  }}
                  whileHover={{ y: -3, boxShadow: '6px 6px 0px var(--black)' }}
                >
                  
                  {/* Card Header Info */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <div>
                      {/* Role & Degree */}
                      <h3 style={{ fontSize: '1.25rem', fontWeight: '900', margin: 0, color: 'var(--black)' }}>
                        {milestone.roleOrDegree}
                      </h3>
                      
                      {/* Organization & Location details */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem', marginTop: '0.2rem', fontSize: '0.85rem', color: '#475569', fontWeight: 'bold' }}>
                        <span>{milestone.companyOrInstitution}</span>
                        {milestone.majorOrSub && (
                          <>
                            <span style={{ opacity: 0.5 }}>•</span>
                            <span style={{ color: '#0f172a' }}>{milestone.majorOrSub}</span>
                          </>
                        )}
                        <span style={{ opacity: 0.5 }}>•</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem', color: '#64748b' }}>
                          <MapPin size={13} /> {milestone.location}
                        </span>
                      </div>
                    </div>

                    {/* Date Period (Right align) */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', color: '#64748b', fontWeight: 'bold', padding: '0.2rem 0.5rem', border: '1.5px solid var(--black)', borderRadius: '4px', backgroundColor: '#f8fafc', flexShrink: 0 }}>
                      <Calendar size={13} />
                      <span>{milestone.dateString}</span>
                    </div>
                  </div>

                  {/* Outcome Highlight Callout Badge */}
                  <div style={{ display: 'flex', alignItems: 'center', marginTop: '0.85rem', marginBottom: '1.25rem' }}>
                    <div className={`neo-box ${milestone.outcomeBadge.colorClass}`} style={{
                      padding: '0.35rem 0.85rem',
                      borderRadius: '4px',
                      fontSize: '0.78rem',
                      fontWeight: '800',
                      border: '2px solid var(--black)',
                      boxShadow: '2px 2px 0px var(--black)',
                      color: '#000000',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      letterSpacing: '0.5px'
                    }}>
                      <span>{milestone.outcomeBadge.icon}</span>
                      <span>KEY OUTCOME: {milestone.outcomeBadge.label}</span>
                    </div>
                  </div>

                  {/* Achievements Bullet List - ALWAYS OPEN */}
                  <div style={{ borderTop: '2px solid var(--black)', paddingTop: '1.25rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 'bold', opacity: 0.6, display: 'block', marginBottom: '0.6rem', letterSpacing: '0.5px' }}>
                      KEY ACCOMPLISHMENTS & RESPONSIBILITIES:
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {milestone.highlights.map((highlight, hIdx) => (
                        <div key={hIdx} className="timeline-bullet-item">
                          <span className="timeline-bullet-marker">✦</span>
                          <span style={{ color: 'var(--black)' }}>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Applied Technologies list - ALWAYS OPEN */}
                  <div style={{ borderTop: '2px solid var(--black)', paddingTop: '1.25rem', marginTop: '1.25rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 'bold', opacity: 0.6, display: 'block', marginBottom: '0.55rem', letterSpacing: '0.5px' }}>
                      TECHNOLOGY STACK APPLIED:
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                      {milestone.skills.map((skill, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={(e) => handleSkillClick(e, skill)}
                          className="neo-box-hover"
                          style={{
                            padding: '0.3rem 0.7rem',
                            fontSize: '0.75rem',
                            fontWeight: 'bold',
                            border: '1.5px solid var(--black)',
                            boxShadow: '2px 2px 0px var(--black)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            color: '#000000',
                            backgroundColor: 'var(--white)'
                          }}
                        >
                          {skill}
                          <ChevronRight size={11} style={{ opacity: 0.6 }} />
                        </button>
                      ))}
                    </div>
                  </div>

                </motion.div>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
};

export default Journey;
