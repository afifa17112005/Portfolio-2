import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Braces, 
  Layout, 
  Server, 
  Cpu, 
  Wrench, 
  Search, 
  ExternalLink, 
  X, 
  Terminal, 
  Code, 
  Award, 
  Activity,
  MessageSquare
} from 'lucide-react';

interface Skill {
  name: string;
  category: 'LANGUAGES' | 'FRONTEND' | 'BACKEND' | 'DATA_AI' | 'TOOLS' | 'PROFESSIONAL';
  level: 'Expert' | 'Advanced' | 'Intermediate';
  rating: number;
  experienceYears: number;
  description: string;
  bulletPoints: string[];
  projects: string[];
}

const ALL_SKILLS: Skill[] = [
  // Languages
  {
    name: 'Python',
    category: 'LANGUAGES',
    level: 'Expert',
    rating: 5,
    experienceYears: 3,
    description: 'My primary language for algorithms, machine learning, and automation. Focused on writing clean, optimized, and highly maintainable Pythonic code.',
    bulletPoints: [
      'Clean code architecture adhering strictly to PEP 8 standards',
      'Experienced with the scientific Python stack (NumPy, Pandas, Matplotlib)',
      'Built and deployed high-performance APIs using FastAPI and Streamlit',
      'Advanced automation, web scraping, and custom scripting utilities'
    ],
    projects: ['IPL Win Probability Predictor', 'Heart Disease Predictor', 'Smart Parking System', 'NutriCare – AI Nutrition Assistant', 'AI Preventive Health Assistant']
  },
  {
    name: 'TypeScript',
    category: 'LANGUAGES',
    level: 'Advanced',
    rating: 4,
    experienceYears: 2,
    description: 'Bridges the gap between backend type safety and front-end interactivity. Experienced in scaling web applications with strict compilation checks.',
    bulletPoints: [
      'Advanced types: Generics, Mapped Types, and complex Utility Types',
      'Seamless integration with React and Next.js for bug-resistant projects',
      'Improved code architecture, self-documentation, and developer velocity'
    ],
    projects: ['Where Is The Bus']
  },
  {
    name: 'JavaScript',
    category: 'LANGUAGES',
    level: 'Expert',
    rating: 5,
    experienceYears: 3,
    description: 'Deep understanding of modern ES6+ features, asynchronous patterns (Promises, async/await), DOM manipulation, and browser performance.',
    bulletPoints: [
      'Asynchronous programming, event loop mechanics, and AJAX requests',
      'Client-side storage, Web APIs, and hardware integration features',
      'High proficiency in functional concepts, scoping, and closure mechanics'
    ],
    projects: ['Where Is The Bus']
  },
  {
    name: 'Java',
    category: 'LANGUAGES',
    level: 'Intermediate',
    rating: 3,
    experienceYears: 2,
    description: 'Academic and project experience in object-oriented programming. Familiar with data structures, algorithms, and JVM memory principles.',
    bulletPoints: [
      'Strong grasp of OOP principles (Inheritance, Polymorphism, Encapsulation)',
      'Familiar with standard collections frameworks and multi-threading basics',
      'Implemented clean data structures and algorithmic puzzle solutions'
    ],
    projects: []
  },
  {
    name: 'SQL',
    category: 'LANGUAGES',
    level: 'Advanced',
    rating: 4,
    experienceYears: 2,
    description: 'Writing performant queries, relational schema design, database normalization, and integrating databases with server applications.',
    bulletPoints: [
      'Relational algebra, complex joins, subqueries, and window functions',
      'Database schema modeling and indexing for query speed optimization',
      'Hands-on experience with PostgreSQL, Supabase, SQLite, and MySQL'
    ],
    projects: ['Where Is The Bus', 'IPL Win Probability Predictor']
  },

  // Frontend
  {
    name: 'React',
    category: 'FRONTEND',
    level: 'Expert',
    rating: 5,
    experienceYears: 2,
    description: 'Core front-end library for building interactive single-page apps. Skilled in custom hooks, state management, and optimized render cycles.',
    bulletPoints: [
      'State management (Context API, Redux/Zustand) and custom hooks',
      'Component lifecycle optimization, code-splitting, and memoization',
      'Responsive design implementation with clean, modular components'
    ],
    projects: ['Where Is The Bus', 'NutriCare – AI Nutrition Assistant']
  },
  {
    name: 'Next.js',
    category: 'FRONTEND',
    level: 'Advanced',
    rating: 4,
    experienceYears: 1.5,
    description: 'Production-ready React framework for server-side rendering, static site generation, and server actions.',
    bulletPoints: [
      'App Router architecture, Server & Client Components segregation',
      'SEO optimization, dynamic route handlers, and pre-rendering strategies',
      'Seamless deployment on Vercel with edge runtime configurations'
    ],
    projects: ['NutriCare – AI Nutrition Assistant']
  },
  {
    name: 'Tailwind CSS',
    category: 'FRONTEND',
    level: 'Expert',
    rating: 5,
    experienceYears: 2.5,
    description: 'Utility-first styling approach for rapid prototyping and clean, maintainable, and responsive layouts.',
    bulletPoints: [
      'Custom theme configuration and extending style parameters',
      'Mobile-first responsive design implementation',
      'Writing clean utility classes without bloating stylesheets'
    ],
    projects: ['Where Is The Bus']
  },

  // Backend
  {
    name: 'Node.js',
    category: 'BACKEND',
    level: 'Advanced',
    rating: 4,
    experienceYears: 2,
    description: 'Server-side execution environment for building scalable backend network applications and API gateways.',
    bulletPoints: [
      'Asynchronous and event-driven non-blocking I/O operations',
      'Integration with Express.js for building robust server architectures',
      'Package management via npm, custom module imports, and system processes'
    ],
    projects: ['Where Is The Bus']
  },
  {
    name: 'Express',
    category: 'BACKEND',
    level: 'Advanced',
    rating: 4,
    experienceYears: 2,
    description: 'Fast, unopinionated minimalist web framework for Node.js. Used to develop RESTful APIs and middleware pipelines.',
    bulletPoints: [
      'Middleware design for routing, authentication, and error handling',
      'Integration with SQL/NoSQL databases for secure CRUD operations',
      'JWT-based secure authentication and CORS configuration'
    ],
    projects: ['Where Is The Bus']
  },
  {
    name: 'FastAPI',
    category: 'BACKEND',
    level: 'Advanced',
    rating: 4,
    experienceYears: 1.5,
    description: 'Modern, fast web framework for building APIs with Python based on standard Python type hints.',
    bulletPoints: [
      'Automated documentation generation via Swagger UI / ReDoc',
      'Asynchronous endpoint routing using async/await syntax',
      'Type-safety and validation with Pydantic schemas'
    ],
    projects: ['NutriCare – AI Nutrition Assistant']
  },
  {
    name: 'REST APIs',
    category: 'BACKEND',
    level: 'Expert',
    rating: 5,
    experienceYears: 2.5,
    description: 'Designing clean, semantic RESTful web services. Expert in HTTP methods, status codes, query filtering, and documentation.',
    bulletPoints: [
      'Designing resource-oriented URLs and nested API structures',
      'Standardized JSON error messaging and structured payloads',
      'Integrating third-party APIs (payment gateways, geo-tracking, sports data)'
    ],
    projects: ['Where Is The Bus', 'NutriCare – AI Nutrition Assistant']
  },

  // Data / AI
  {
    name: 'Machine Learning',
    category: 'DATA_AI',
    level: 'Advanced',
    rating: 4,
    experienceYears: 2,
    description: 'Core ML concepts: Supervised/Unsupervised learning, regression, classification, clustering, and model validation.',
    bulletPoints: [
      'Implemented algorithms: Random Forests, Logistic Regression, XGBoost',
      'Hyperparameter tuning, cross-validation, and performance metrics (F1, ROC-AUC)',
      'Data preprocessing, feature engineering, and handling imbalanced datasets'
    ],
    projects: ['IPL Win Probability Predictor', 'Heart Disease Predictor', 'AI Preventive Health Assistant']
  },
  {
    name: 'Data Analytics',
    category: 'DATA_AI',
    level: 'Advanced',
    rating: 4,
    experienceYears: 2,
    description: 'Extracting actionable insights from complex datasets. Experienced in data manipulation and visualization dashboards.',
    bulletPoints: [
      'Exploratory Data Analysis (EDA) to uncover trends and patterns',
      'Data cleaning (imputation of missing values, outlier detection)',
      'Interactive dashboard creation and visual reporting of metrics'
    ],
    projects: ['IPL Win Probability Predictor', 'Heart Disease Predictor', 'Smart Parking System']
  },
  {
    name: 'Generative AI',
    category: 'DATA_AI',
    level: 'Intermediate',
    rating: 3,
    experienceYears: 1,
    description: 'Building workflows around Large Language Models (LLMs), prompt engineering, and context injection.',
    bulletPoints: [
      'Integrating OpenAI / Anthropic APIs with front-end React/Next.js apps',
      'Designing contextual prompts for personalized nutritional/wellness recommendations',
      'Working with structured model outputs and API responses'
    ],
    projects: ['NutriCare – AI Nutrition Assistant', 'AI Preventive Health Assistant']
  },
  {
    name: 'Streamlit',
    category: 'DATA_AI',
    level: 'Advanced',
    rating: 4,
    experienceYears: 1.5,
    description: 'Rapid prototyping tool for building web interfaces for data science and machine learning applications in pure Python.',
    bulletPoints: [
      'Developing data dashboards and predictive analytics pages quickly',
      'Integrating ML prediction models directly into live web apps',
      'Hosting and deploying applications on Streamlit Community Cloud'
    ],
    projects: ['Heart Disease Predictor', 'AI Preventive Health Assistant']
  },

  // Tools & Platforms
  {
    name: 'Git',
    category: 'TOOLS',
    level: 'Expert',
    rating: 5,
    experienceYears: 3,
    description: 'Distributed version control system. Skilled in standard team git flows, resolving merge conflicts, and repository health.',
    bulletPoints: [
      'Branching models, pull requests, code reviews, and tagging releases',
      'Rebasing, interactive staging, cherry-picking, and reflog usage',
      'Structuring clean commit histories and semantic release practices'
    ],
    projects: ['Where Is The Bus', 'Heart Disease Predictor', 'AI Preventive Health Assistant']
  },
  {
    name: 'GitHub',
    category: 'TOOLS',
    level: 'Expert',
    rating: 5,
    experienceYears: 3,
    description: 'Central hub for collaboration, issue tracking, project management, and automated pipelines.',
    bulletPoints: [
      'Creating CI/CD pipelines using GitHub Actions workflows',
      'Collaborative workflow management, issue triage, and wikis',
      'Deployments integration with Vercel and third-party hosting'
    ],
    projects: ['Where Is The Bus', 'Heart Disease Predictor', 'AI Preventive Health Assistant']
  },
  {
    name: 'Vercel',
    category: 'TOOLS',
    level: 'Advanced',
    rating: 4,
    experienceYears: 2,
    description: 'Cloud platform for static sites and serverless functions, optimized for React and Next.js applications.',
    bulletPoints: [
      'Setting up automated deployments from GitHub branches',
      'Configuring serverless routes, environment variables, and redirects',
      'Optimizing performance metrics (Core Web Vitals) through platform tools'
    ],
    projects: ['Where Is The Bus', 'NutriCare – AI Nutrition Assistant', 'Emara Interiors']
  },
  {
    name: 'Supabase',
    category: 'TOOLS',
    level: 'Intermediate',
    rating: 3,
    experienceYears: 1,
    description: 'Open-source Firebase alternative. Leveraging PostgreSQL for database, authentication, and instant API generation.',
    bulletPoints: [
      'Relational table creation with Row Level Security (RLS) policies',
      'Integrating Supabase Auth client-side for user registrations and logins',
      'Working with auto-generated REST endpoints and subscription triggers'
    ],
    projects: []
  },
  {
    name: 'Figma',
    category: 'TOOLS',
    level: 'Intermediate',
    rating: 3,
    experienceYears: 1.5,
    description: 'Collaborative UI/UX design tool. Transforming wireframes into high-fidelity mockups and exporting assets.',
    bulletPoints: [
      'Designing mockups, wireframes, and responsive user flows',
      'Using components, auto-layouts, and color styles for design systems',
      'Extracting design tokens and CSS attributes for frontend building'
    ],
    projects: []
  },
  {
    name: 'IoT Basics',
    category: 'TOOLS',
    level: 'Intermediate',
    rating: 3,
    experienceYears: 1.5,
    description: 'Hardware-to-software interfacing using microcontrollers (Arduino, ESP32) and sensors integration.',
    bulletPoints: [
      'Reading analog/digital sensors and transmitting data over Wi-Fi',
      'Basic networking protocols for IoT devices (HTTP request client, MQTT)',
      'Building physical-world projects linked to analytics dashboards'
    ],
    projects: ['Smart Parking System']
  },
  {
    name: 'Excel',
    category: 'TOOLS',
    level: 'Advanced',
    rating: 4,
    experienceYears: 2,
    description: 'Spreadsheet modeling, data cleaning, pivot tables, and analytical reporting for business and data analytics workflows.',
    bulletPoints: [
      'Data cleaning, conditional formatting, and lookup formulas (VLOOKUP, XLOOKUP, INDEX/MATCH)',
      'Pivot tables, summary dashboards, and trend visualization',
      'Structured dataset preparation prior to SQL and Python analysis'
    ],
    projects: ['IPL Win Probability Predictor', 'Heart Disease Predictor']
  },
  {
    name: 'PowerPoint',
    category: 'TOOLS',
    level: 'Advanced',
    rating: 4,
    experienceYears: 3,
    description: 'Creating clear, structured, and visually engaging technical presentations, project pitches, and analytical reports.',
    bulletPoints: [
      'Translating complex technical and data findings into executive-ready slides',
      'Designing clean layouts, charts, and storytelling flows for hackathons and internships',
      'Presenting project demos and proposals effectively to stakeholders'
    ],
    projects: []
  },

  // Professional & Soft Skills
  {
    name: 'Communication',
    category: 'PROFESSIONAL',
    level: 'Expert',
    rating: 5,
    experienceYears: 3,
    description: 'Clear technical and client-facing communication across freelance deliveries, team hackathons, and internship collaborations.',
    bulletPoints: [
      'Gathering client requirements and incorporating iterative feedback on freelance projects',
      'Collaborating across cross-functional engineering and marketing teams',
      'Documenting technical solutions and presenting insights clearly to non-technical audiences'
    ],
    projects: ['Emara Interiors']
  }
];

const CATEGORY_MAP = {
  LANGUAGES: {
    title: 'Languages',
    colorClass: 'bg-yellow',
    colorVar: 'var(--yellow)',
    icon: <Braces size={18} />
  },
  FRONTEND: {
    title: 'Frontend',
    colorClass: 'bg-blue',
    colorVar: 'var(--blue)',
    icon: <Layout size={18} />
  },
  BACKEND: {
    title: 'Backend & APIs',
    colorClass: 'bg-green',
    colorVar: 'var(--green)',
    icon: <Server size={18} />
  },
  DATA_AI: {
    title: 'Data & Applied AI',
    colorClass: 'bg-pink',
    colorVar: 'var(--pink)',
    icon: <Cpu size={18} />
  },
  TOOLS: {
    title: 'Tools & Platforms',
    colorClass: 'bg-purple',
    colorVar: 'var(--purple)',
    icon: <Wrench size={18} />
  },
  PROFESSIONAL: {
    title: 'Professional Skills',
    colorClass: 'bg-yellow',
    colorVar: 'var(--yellow)',
    icon: <MessageSquare size={18} />
  }
};

const PROFICIENCY_MAP = {
  Expert: {
    title: 'Daily Driver (Expert)',
    colorClass: 'bg-green',
    colorVar: 'var(--green)',
    desc: 'Deep mastery, immediate implementation capacity, standard coding conventions.'
  },
  Advanced: {
    title: 'Production Ready (Advanced)',
    colorClass: 'bg-blue',
    colorVar: 'var(--blue)',
    desc: 'Capable of shipping reliable, complex features, optimization, and debugging.'
  },
  Intermediate: {
    title: 'Familiar & Adapting (Intermediate)',
    colorClass: 'bg-purple',
    colorVar: 'var(--purple)',
    desc: 'Familiar syntax, capable of building under guidance or active self-learning.'
  }
};

const Skills = () => {
  const [search, setSearch] = useState('');
  const [groupBy, setGroupBy] = useState<'category' | 'proficiency'>('category');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Check screen size for mobile responsiveness
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 992);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Filter skills based on search query and category filters
  const filteredSkills = useMemo(() => {
    return ALL_SKILLS.filter(skill => {
      const matchesSearch = skill.name.toLowerCase().includes(search.toLowerCase()) ||
                            skill.description.toLowerCase().includes(search.toLowerCase()) ||
                            skill.level.toLowerCase().includes(search.toLowerCase());
      
      const matchesCategory = activeCategoryFilter === 'All' || skill.category === activeCategoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategoryFilter]);

  // Grouped skills based on selection
  const groupedSkills = useMemo(() => {
    if (groupBy === 'category') {
      const groups: Record<string, Skill[]> = {
        LANGUAGES: [],
        FRONTEND: [],
        BACKEND: [],
        DATA_AI: [],
        TOOLS: [],
        PROFESSIONAL: []
      };
      
      filteredSkills.forEach(skill => {
        if (groups[skill.category]) {
          groups[skill.category].push(skill);
        }
      });
      
      return Object.entries(groups).filter(([_, list]) => list.length > 0);
    } else {
      const groups: Record<string, Skill[]> = {
        Expert: [],
        Advanced: [],
        Intermediate: []
      };
      
      filteredSkills.forEach(skill => {
        if (groups[skill.level]) {
          groups[skill.level].push(skill);
        }
      });
      
      return Object.entries(groups).filter(([_, list]) => list.length > 0);
    }
  }, [filteredSkills, groupBy]);

  // Project navigation helper
  const handleProjectClick = (projectName: string) => {
    // Close modal if on mobile
    if (isMobile) {
      setSelectedSkill(null);
    }
    
    // Dispatch navigate event to scroll to projects
    window.dispatchEvent(new CustomEvent('custom:navigate', { detail: '#projects' }));
    
    // Smooth scroll and flash the matched card
    setTimeout(() => {
      const projectCards = Array.from(document.querySelectorAll('#projects-section .neo-box'));
      const targetCard = projectCards.find(card => {
        const h3 = card.querySelector('h3');
        return h3 && h3.textContent?.trim().toLowerCase() === projectName.trim().toLowerCase();
      });
      if (targetCard) {
        targetCard.classList.add('highlight-flash');
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => {
          targetCard.classList.remove('highlight-flash');
        }, 3000);
      }
    }, 600);
  };

  const renderRatingBlocks = (rating: number, colorVar: string) => {
    return (
      <div style={{ display: 'flex', gap: '4px', fontSize: '1.1rem', fontFamily: 'monospace' }}>
        {[1, 2, 3, 4, 5].map((num) => (
          <span
            key={num}
            style={{
              color: num <= rating ? colorVar : 'var(--bg-dots)',
              textShadow: num <= rating ? `0 0 5px ${colorVar}` : 'none',
              fontWeight: 'bold'
            }}
          >
            ■
          </span>
        ))}
      </div>
    );
  };

  // Diagnostic Stats for empty state
  const statsSummary = useMemo(() => {
    const expertCount = ALL_SKILLS.filter(s => s.level === 'Expert').length;
    const advCount = ALL_SKILLS.filter(s => s.level === 'Advanced').length;
    const intCount = ALL_SKILLS.filter(s => s.level === 'Intermediate').length;
    return { expertCount, advCount, intCount, total: ALL_SKILLS.length };
  }, []);

  return (
    <section id="skills" className="container" style={{ padding: '4rem 0' }}>
      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: start;
        }
        @media (min-width: 992px) {
          .skills-grid {
            grid-template-columns: 1.15fr 0.85fr;
          }
        }
        .skills-control-bar {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          margin-bottom: 2rem;
        }
        @media (min-width: 768px) {
          .skills-control-bar {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }
        .skills-search-wrapper {
          position: relative;
          width: 100%;
        }
        @media (min-width: 768px) {
          .skills-search-wrapper {
            width: 320px;
          }
        }
        .filter-btn-container {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }
        .spec-panel-wrapper {
          position: sticky;
          top: 6rem;
          z-index: 10;
        }
        .mobile-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1.5rem;
        }
        .mobile-modal-content {
          width: 100%;
          max-width: 550px;
          max-height: 85vh;
          overflow-y: auto;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 1; }
        }
        .blinking-dot {
          animation: pulse-dot 1.5s infinite;
        }
      `}</style>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="neo-box bg-pink" style={{
          textAlign: 'center',
          padding: '1rem',
          marginBottom: '3rem',
          fontSize: '2rem',
          display: 'block',
          width: '100%',
          boxSizing: 'border-box'
        }}>
        Core Expertise & Skills
      </motion.h2>

      {/* Control Bar: Search & Grouping Toggle */}
      <div className="skills-control-bar">
        {/* Toggle between Category and Proficiency */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 'bold', opacity: 0.7 }}>GROUP BY:</span>
          <div className="neo-box" style={{ display: 'inline-flex', padding: '0.25rem', backgroundColor: 'var(--white)', gap: '0.25rem', width: 'fit-content' }}>
            <button
              onClick={() => { setGroupBy('category'); setSelectedSkill(null); }}
              style={{
                padding: '0.5rem 1.25rem',
                fontWeight: 'bold',
                fontSize: '0.85rem',
                border: '2px solid var(--black)',
                borderRadius: '2px',
                cursor: 'pointer',
                backgroundColor: groupBy === 'category' ? 'var(--blue)' : 'var(--white)',
                boxShadow: groupBy === 'category' ? 'none' : '2px 2px 0px var(--black)',
                transform: groupBy === 'category' ? 'translate(2px, 2px)' : 'none',
                color: 'var(--black)',
                transition: 'all 0.1s ease'
              }}
            >
              Category
            </button>
            <button
              onClick={() => { setGroupBy('proficiency'); setSelectedSkill(null); }}
              style={{
                padding: '0.5rem 1.25rem',
                fontWeight: 'bold',
                fontSize: '0.85rem',
                border: '2px solid var(--black)',
                borderRadius: '2px',
                cursor: 'pointer',
                backgroundColor: groupBy === 'proficiency' ? 'var(--blue)' : 'var(--white)',
                boxShadow: groupBy === 'proficiency' ? 'none' : '2px 2px 0px var(--black)',
                transform: groupBy === 'proficiency' ? 'translate(2px, 2px)' : 'none',
                color: 'var(--black)',
                transition: 'all 0.1s ease'
              }}
            >
              Proficiency Level
            </button>
          </div>
        </div>

        {/* Search Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 'bold', opacity: 0.7 }}>SEARCH SYSTEM:</span>
          <div className="skills-search-wrapper">
            <div className="neo-box" style={{ 
              display: 'flex', 
              alignItems: 'center', 
              padding: '0.5rem 1rem', 
              backgroundColor: 'var(--white)',
              gap: '0.75rem' 
            }}>
              <Search size={18} style={{ opacity: 0.6, flexShrink: 0 }} />
              <input
                type="text"
                placeholder="Search skills, details, tags..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  border: 'none',
                  outline: 'none',
                  backgroundColor: 'transparent',
                  fontFamily: 'inherit',
                  fontSize: '0.9rem',
                  color: 'var(--black)',
                  width: '100%'
                }}
              />
              {search && (
                <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Category Quick Filter Chips (only active when grouping by category) */}
      {groupBy === 'category' && (
        <div style={{ marginBottom: '2.5rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 'bold', opacity: 0.7 }}>FILTER CATEGORY:</span>
          <div className="filter-btn-container">
            {['All', 'LANGUAGES', 'FRONTEND', 'BACKEND', 'DATA_AI', 'TOOLS', 'PROFESSIONAL'].map((catKey) => {
              const isActive = activeCategoryFilter === catKey;
              const title = catKey === 'All' ? 'All Skills' : CATEGORY_MAP[catKey as keyof typeof CATEGORY_MAP]?.title;
              const colorClass = catKey === 'All' ? 'bg-yellow' : CATEGORY_MAP[catKey as keyof typeof CATEGORY_MAP]?.colorClass;
              
              return (
                <button
                  key={catKey}
                  onClick={() => { setActiveCategoryFilter(catKey); setSelectedSkill(null); }}
                  className={`neo-box-hover ${isActive ? colorClass : ''}`}
                  style={{
                    padding: '0.4rem 1rem',
                    fontWeight: 'bold',
                    fontSize: '0.8rem',
                    border: '2px solid var(--black)',
                    boxShadow: isActive ? 'none' : '3px 3px 0px var(--black)',
                    transform: isActive ? 'translate(2px, 2px)' : 'none',
                    cursor: 'pointer',
                    backgroundColor: isActive ? undefined : 'var(--white)',
                    color: 'var(--black)'
                  }}
                >
                  {title}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Grid containing Skills Groups (left) & Specs Panel (right) */}
      <div className="skills-grid">
        
        {/* Left Side: Skills List */}
        <motion.div
          layout
          style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
        >
          {filteredSkills.length === 0 ? (
            <div className="neo-box" style={{ padding: '3rem', textAlign: 'center', backgroundColor: 'var(--white)' }}>
              <Terminal size={32} style={{ marginBottom: '1rem', opacity: 0.5 }} />
              <h3>No Matches Found</h3>
              <p style={{ marginTop: '0.5rem', opacity: 0.7 }}>Query returned 0 components in skill catalog. Try searching another term.</p>
            </div>
          ) : (
            groupedSkills.map(([groupKey, skillList]) => {
              // Get details for category or proficiency headers
              let headerTitle = '';
              let headerColorClass = 'bg-white';
              let headerIcon = <Code size={18} />;
              let headerDesc = '';

              if (groupBy === 'category') {
                const catInfo = CATEGORY_MAP[groupKey as keyof typeof CATEGORY_MAP];
                headerTitle = catInfo?.title.toUpperCase();
                headerColorClass = catInfo?.colorClass;
                headerIcon = catInfo?.icon;
              } else {
                const profInfo = PROFICIENCY_MAP[groupKey as keyof typeof PROFICIENCY_MAP];
                headerTitle = profInfo?.title.toUpperCase();
                headerColorClass = profInfo?.colorClass;
                headerIcon = <Award size={18} />;
                headerDesc = profInfo?.desc;
              }

              return (
                <motion.div
                  layout
                  key={groupKey}
                  className="neo-box"
                  style={{
                    backgroundColor: 'var(--white)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  {/* Group Header */}
                  <div className={headerColorClass} style={{
                    padding: '1rem 1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem',
                    borderBottom: 'var(--border-width) solid var(--black)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div className="neo-box bg-white" style={{
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '2px 2px 0px var(--black)',
                        flexShrink: 0
                      }}>
                        {headerIcon}
                      </div>
                      <h3 style={{ fontSize: '1rem', fontWeight: 'bold', margin: 0, color: '#000000' }}>
                        {headerTitle}
                      </h3>
                    </div>
                    {headerDesc && (
                      <p style={{ fontSize: '0.78rem', margin: '0.25rem 0 0 2.5rem', opacity: 0.8, color: '#000000', fontWeight: '500' }}>
                        {headerDesc}
                      </p>
                    )}
                  </div>

                  {/* Group Body - Chip Grid */}
                  <div style={{
                    padding: '1.5rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                    backgroundColor: 'var(--white)'
                  }}>
                    {skillList.map((skill) => {
                      const isSelected = selectedSkill?.name === skill.name;
                      const catInfo = CATEGORY_MAP[skill.category];
                      const activeColor = catInfo?.colorVar || 'var(--blue)';

                      return (
                        <motion.div
                          layoutId={`skill-chip-${skill.name}`}
                          key={skill.name}
                          onClick={() => setSelectedSkill(skill)}
                          whileHover={{ scale: 1.05, y: -2, x: -2, boxShadow: '4px 4px 0px var(--black)' }}
                          whileTap={{ scale: 0.95 }}
                          className="neo-box"
                          style={{
                            padding: '0.5rem 1rem',
                            fontSize: '0.88rem',
                            fontWeight: 'bold',
                            backgroundColor: isSelected ? activeColor : 'var(--white)',
                            color: isSelected ? '#000000' : 'var(--black)',
                            borderColor: isSelected ? 'var(--black)' : 'var(--black)',
                            boxShadow: isSelected ? '2px 2px 0px var(--black)' : '3px 3px 0px var(--black)',
                            transform: isSelected ? 'translate(1px, 1px)' : 'none',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            cursor: 'pointer',
                            transition: 'background-color 0.15s ease'
                          }}
                        >
                          <span style={{ fontSize: '0.75rem', opacity: isSelected ? 1 : 0.4 }}>★</span>
                          {skill.name}
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })
          )}
        </motion.div>

        {/* Right Side: Technical Specs Diagnostics (or Dialog Modal on Mobile) */}
        {!isMobile ? (
          <div className="spec-panel-wrapper">
            <AnimatePresence mode="wait">
              {selectedSkill ? (
                <motion.div
                  key={selectedSkill.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.2 }}
                  className="neo-box bg-white"
                  style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
                >
                  {/* Header */}
                  <div className={CATEGORY_MAP[selectedSkill.category]?.colorClass} style={{
                    padding: '0.85rem 1.25rem',
                    borderBottom: 'var(--border-width) solid var(--black)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#000000' }}>
                      <Terminal size={16} />
                      <span style={{ fontSize: '0.78rem', fontFamily: 'monospace', fontWeight: 'bold' }}>
                        SYSTEM_DIAGNOSTIC: {selectedSkill.name.toUpperCase()}
                      </span>
                    </div>
                    <button 
                      onClick={() => setSelectedSkill(null)}
                      style={{
                        background: 'var(--white)',
                        border: '2px solid var(--black)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '2px',
                        boxShadow: '1px 1px 0px var(--black)'
                      }}
                    >
                      <X size={14} color="var(--black)" />
                    </button>
                  </div>

                  {/* Body */}
                  <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    
                    {/* Title and Rating */}
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', marginBottom: '0.5rem' }}>
                        <h3 style={{ fontSize: '1.6rem', fontWeight: '900', margin: 0 }}>
                          {selectedSkill.name}
                        </h3>
                        <span className={`neo-box ${CATEGORY_MAP[selectedSkill.category]?.colorClass}`} style={{
                          padding: '0.2rem 0.6rem',
                          fontSize: '0.75rem',
                          fontWeight: 'bold',
                          borderWidth: '1.5px',
                          boxShadow: '1.5px 1.5px 0px var(--black)'
                        }}>
                          {selectedSkill.level}
                        </span>
                      </div>
                      
                      {/* Rating block system */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 'bold', opacity: 0.6, letterSpacing: '0.5px' }}>MASTERY:</span>
                        {renderRatingBlocks(selectedSkill.rating, CATEGORY_MAP[selectedSkill.category]?.colorVar)}
                      </div>
                    </div>

                    {/* Stats Box */}
                    <div className="neo-box" style={{
                      backgroundColor: 'var(--bg-color)',
                      padding: '0.75rem 1rem',
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '0.75rem',
                      fontSize: '0.85rem',
                      borderWidth: '2px',
                      boxShadow: 'none'
                    }}>
                      <div>
                        <span style={{ opacity: 0.6, display: 'block', fontSize: '0.7rem', fontWeight: 'bold' }}>USAGE EXPERIENCE:</span>
                        <span style={{ fontWeight: 'bold' }}>{selectedSkill.experienceYears}+ Years</span>
                      </div>
                      <div>
                        <span style={{ opacity: 0.6, display: 'block', fontSize: '0.7rem', fontWeight: 'bold' }}>SYSTEM CATEGORY:</span>
                        <span style={{ fontWeight: 'bold' }}>{CATEGORY_MAP[selectedSkill.category]?.title}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', opacity: 0.6, display: 'block', marginBottom: '0.25rem', letterSpacing: '0.5px' }}>TECHNICAL OVERVIEW:</span>
                      <p style={{ fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--black)', opacity: 0.9 }}>
                        {selectedSkill.description}
                      </p>
                    </div>

                    {/* Key Competencies */}
                    <div>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', opacity: 0.6, display: 'block', marginBottom: '0.4rem', letterSpacing: '0.5px' }}>CORE CAPABILITIES:</span>
                      <ul style={{ 
                        paddingLeft: '1.2rem', 
                        margin: 0, 
                        fontSize: '0.85rem', 
                        lineHeight: '1.5', 
                        display: 'flex', 
                        flexDirection: 'column', 
                        gap: '0.35rem' 
                      }}>
                        {selectedSkill.bulletPoints.map((pt, i) => (
                          <li key={i} style={{ color: 'var(--black)' }}>{pt}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Connected Projects */}
                    {selectedSkill.projects.length > 0 && (
                      <div style={{ borderTop: '2px solid var(--black)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 'bold', opacity: 0.6, display: 'block', marginBottom: '0.5rem', letterSpacing: '0.5px' }}>PORTFOLIO INTEGRATIONS:</span>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                          {selectedSkill.projects.map((proj, i) => (
                            <button
                              key={i}
                              onClick={() => handleProjectClick(proj)}
                              className="neo-box-hover bg-yellow"
                              style={{
                                padding: '0.35rem 0.75rem',
                                fontSize: '0.75rem',
                                fontWeight: 'bold',
                                border: '1.5px solid var(--black)',
                                boxShadow: '2px 2px 0px var(--black)',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.35rem',
                                color: '#000000'
                              }}
                            >
                              <ExternalLink size={12} />
                              {proj}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                </motion.div>
              ) : (
                /* Stats Panel - Empty State */
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="neo-box bg-white"
                  style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
                >
                  <div style={{
                    padding: '0.85rem 1.25rem',
                    borderBottom: 'var(--border-width) solid var(--black)',
                    backgroundColor: 'var(--black)',
                    color: 'var(--white)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <Activity size={16} className="blinking-dot" style={{ color: 'var(--green)' }} />
                    <span style={{ fontSize: '0.78rem', fontFamily: 'monospace', fontWeight: 'bold' }}>
                      SYSTEM_STATUS: INTEGRITY_OK
                    </span>
                  </div>

                  <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                      <h4 style={{ fontSize: '1.15rem', fontWeight: '900', marginBottom: '0.5rem' }}>
                        &gt; DEV_CONSOLE ACTIVE
                      </h4>
                      <p style={{ fontSize: '0.85rem', lineHeight: '1.5', opacity: 0.8 }}>
                        Welcome to the Google-spec skill analyzer. Click any skill chip to inspect detailed experience metrics, core competencies, and associated project deployments.
                      </p>
                    </div>

                    <div className="neo-box" style={{
                      backgroundColor: 'var(--bg-color)',
                      padding: '1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                      fontSize: '0.82rem',
                      borderWidth: '2px',
                      boxShadow: 'none'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>TOTAL TECH STACK:</span>
                        <span style={{ fontWeight: 'bold' }}>{statsSummary.total} Technologies</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>DAILY DRIVERS (EXPERT):</span>
                        <span style={{ fontWeight: 'bold', color: 'var(--green)' }}>{statsSummary.expertCount} Skills</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>PRODUCTION READY (ADVANCED):</span>
                        <span style={{ fontWeight: 'bold', color: 'var(--blue)' }}>{statsSummary.advCount} Skills</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>FAMILIAR / ADAPTING:</span>
                        <span style={{ fontWeight: 'bold', color: 'var(--purple)' }}>{statsSummary.intCount} Skills</span>
                      </div>
                    </div>

                    <div>
                      <span style={{ fontSize: '0.72rem', fontWeight: 'bold', opacity: 0.6, display: 'block', marginBottom: '0.5rem', letterSpacing: '0.5px' }}>DAILY DRIVERS ACTIVE STATS:</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                        {['Python', 'React', 'JavaScript', 'TypeScript', 'Node.js', 'FastAPI', 'SQL', 'Git'].map((driver) => (
                          <div key={driver} style={{
                            fontSize: '0.72rem',
                            fontWeight: 'bold',
                            padding: '0.25rem 0.5rem',
                            border: '1.5px solid var(--black)',
                            borderRadius: '3px',
                            backgroundColor: 'var(--white)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.35rem'
                          }}>
                            <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--green)', borderRadius: '50%' }} className="blinking-dot" />
                            {driver}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : null}

      </div>

      {/* Mobile Spec Sheet Overlay Modal */}
      {isMobile && (
        <AnimatePresence>
          {selectedSkill && (
            <div className="mobile-modal-overlay">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                className="mobile-modal-content neo-box bg-white"
                style={{ display: 'flex', flexDirection: 'column' }}
              >
                {/* Header */}
                <div className={CATEGORY_MAP[selectedSkill.category]?.colorClass} style={{
                  padding: '1rem 1.25rem',
                  borderBottom: 'var(--border-width) solid var(--black)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#000000' }}>
                    <Terminal size={16} />
                    <span style={{ fontSize: '0.78rem', fontFamily: 'monospace', fontWeight: 'bold' }}>
                      DIAGNOSTIC: {selectedSkill.name.toUpperCase()}
                    </span>
                  </div>
                  <button 
                    onClick={() => setSelectedSkill(null)}
                    style={{
                      background: 'var(--white)',
                      border: '2px solid var(--black)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '4px',
                      boxShadow: '1px 1px 0px var(--black)'
                    }}
                  >
                    <X size={16} color="var(--black)" />
                  </button>
                </div>

                {/* Body */}
                <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  
                  {/* Title and Rating */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem 1rem', marginBottom: '0.5rem' }}>
                      <h3 style={{ fontSize: '1.5rem', fontWeight: '900', margin: 0 }}>
                        {selectedSkill.name}
                      </h3>
                      <span className={`neo-box ${CATEGORY_MAP[selectedSkill.category]?.colorClass}`} style={{
                        padding: '0.15rem 0.5rem',
                        fontSize: '0.72rem',
                        fontWeight: 'bold',
                        borderWidth: '1.5px',
                        boxShadow: '1.5px 1.5px 0px var(--black)'
                      }}>
                        {selectedSkill.level}
                      </span>
                    </div>
                    
                    {/* Rating block system */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', opacity: 0.6 }}>MASTERY:</span>
                      {renderRatingBlocks(selectedSkill.rating, CATEGORY_MAP[selectedSkill.category]?.colorVar)}
                    </div>
                  </div>

                  {/* Stats Box */}
                  <div className="neo-box" style={{
                    backgroundColor: 'var(--bg-color)',
                    padding: '0.75rem',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '0.5rem',
                    fontSize: '0.8rem',
                    borderWidth: '2px',
                    boxShadow: 'none'
                  }}>
                    <div>
                      <span style={{ opacity: 0.6, display: 'block', fontSize: '0.65rem', fontWeight: 'bold' }}>EXPERIENCE:</span>
                      <span style={{ fontWeight: 'bold' }}>{selectedSkill.experienceYears}+ Years</span>
                    </div>
                    <div>
                      <span style={{ opacity: 0.6, display: 'block', fontSize: '0.65rem', fontWeight: 'bold' }}>CATEGORY:</span>
                      <span style={{ fontWeight: 'bold' }}>{CATEGORY_MAP[selectedSkill.category]?.title}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 'bold', opacity: 0.6, display: 'block', marginBottom: '0.25rem' }}>OVERVIEW:</span>
                    <p style={{ fontSize: '0.85rem', lineHeight: '1.5', color: 'var(--black)', opacity: 0.9 }}>
                      {selectedSkill.description}
                    </p>
                  </div>

                  {/* Key Competencies */}
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 'bold', opacity: 0.6, display: 'block', marginBottom: '0.4rem' }}>CORE CAPABILITIES:</span>
                    <ul style={{ 
                      paddingLeft: '1.2rem', 
                      margin: 0, 
                      fontSize: '0.82rem', 
                      lineHeight: '1.5', 
                      display: 'flex', 
                      flexDirection: 'column', 
                      gap: '0.35rem' 
                    }}>
                      {selectedSkill.bulletPoints.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Connected Projects */}
                  {selectedSkill.projects.length > 0 && (
                    <div style={{ borderTop: '2px solid var(--black)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', opacity: 0.6, display: 'block', marginBottom: '0.5rem' }}>PORTFOLIO INTEGRATIONS:</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {selectedSkill.projects.map((proj, i) => (
                          <button
                            key={i}
                            onClick={() => handleProjectClick(proj)}
                            className="neo-box-hover bg-yellow"
                            style={{
                              padding: '0.35rem 0.75rem',
                              fontSize: '0.75rem',
                              fontWeight: 'bold',
                              border: '1.5px solid var(--black)',
                              boxShadow: '2px 2px 0px var(--black)',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.35rem',
                              color: '#000000'
                            }}
                          >
                            <ExternalLink size={12} />
                            {proj}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Close button for mobile */}
                  <button
                    onClick={() => setSelectedSkill(null)}
                    className="neo-btn bg-blue"
                    style={{
                      width: '100%',
                      padding: '0.6rem',
                      fontWeight: 'bold',
                      fontSize: '0.9rem',
                      marginTop: '0.5rem'
                    }}
                  >
                    Close Specs
                  </button>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      )}

    </section>
  );
};

export default Skills;
