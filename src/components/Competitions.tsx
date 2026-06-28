import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  UserCheck, 
  ExternalLink, 
  Users, 
  Award, 
  CheckCircle, 
  ShieldAlert, 
  QrCode,
  Sparkles,
  Info
} from 'lucide-react';

interface Competition {
  id: string;
  title: string;
  organizer: string;
  date: string;
  role: string;
  team?: string;
  scope?: string;
  highlight: string;
  description: string;
  certificateImg: string;
  certificateType: 'Participation' | 'Achievement' | 'Appreciation';
  colorClass: string;
  stats?: { label: string; value: string }[];
  certificateDetails: {
    wording: string;
    authority: string[];
    credentialId?: string;
    roundDetail?: string;
  };
}

const COMPETITIONS: Competition[] = [
  {
    id: 'cognizant-technoverse',
    title: 'Technoverse Hackathon 2026',
    organizer: 'Cognizant® India',
    date: '2026',
    role: 'Hackathon Competitor',
    certificateType: 'Appreciation',
    scope: 'Corporate Innovation Hackathon',
    highlight: 'Selected & competed in Cognizant\'s flagship technical hackathon.',
    description: 'Awarded a Certificate of Appreciation in recognition of active participation in the Cognizant® Technoverse Hackathon 2026, designing scalable engineering solutions.',
    certificateImg: '/cognizant_technoverse.png',
    colorClass: 'bg-blue',
    stats: [{ label: 'Credential ID', value: 'SUPERSET-F2746-7A010' }],
    certificateDetails: {
      wording: 'Certificate of Appreciation. This certificate is awarded to Afifa A in recognition of participation in the Cognizant® Technoverse Hackathon 2026.',
      authority: [
        'Rajesh Varrier (President - Global Operations, Chairman and Managing Director, Cognizant India)',
        'Atul Sahgal (Senior Vice President, Talent Acquisition)'
      ],
      credentialId: 'SUPERSET-F2746-7A010'
    }
  },
  {
    id: 'anvil-hackathon',
    title: 'Anvil Hackathon (Ascent)',
    organizer: 'Scaler School of Technology',
    date: 'May 16-17, 2026',
    role: 'Hackathon Competitor',
    certificateType: 'Participation',
    scope: 'Annual Builders TechFest',
    highlight: 'Demonstrated innovation, problem-solving, and collaboration.',
    description: 'Participated in the Anvil Hackathon at Ascent, the annual Builders TechFest of Scaler School of Technology. Evaluated on innovation, technical acumen, and collaborative builder spirit.',
    certificateImg: '/anvil_hackathon.png',
    colorClass: 'bg-yellow',
    certificateDetails: {
      wording: 'This certificate is proudly presented to Afifa A for demonstrating innovation and technical excellence at Ascent, the annual Builders TechFest of Scaler School of Technology held on 16th & 17th May 2026, and showcasing strong problem-solving skills, technical acumen, and collaborative spirit in the event Anvil Hackathon.',
      authority: [
        'Anshuman Singh (Co-founder, Scaler)'
      ]
    }
  },
  {
    id: 'elite-hack',
    title: 'Elite Hack 1.0',
    organizer: 'Elite Coders',
    date: '2026',
    role: 'Hackathon Competitor',
    team: 'Techsquids',
    certificateType: 'Participation',
    scope: 'Global Scale (7,500+ Devs | 900+ Teams)',
    highlight: 'Ranked and competed in a massive global developer sprint.',
    description: 'Participated as part of Team Techsquids in Elite Hack 1.0, a massive global online hackathon organized by Elite Coders. Appreciated for creativity, dedication, and builder spirit.',
    certificateImg: '/elite_hack.png',
    colorClass: 'bg-purple',
    stats: [
      { label: 'Total Teams', value: '900+' },
      { label: 'Participants', value: '7,500+' }
    ],
    certificateDetails: {
      wording: 'This is to certify that Afifa A from Saveetha Engineering College as Team Techsquids has participated in Elite Hack 1.0, a global online hackathon organized by Elite Coders that brought together 7,500+ participants and 900+ teams. We appreciate their creativity, dedication, and builder spirit demonstrated throughout the hackathon.',
      authority: [
        'Nishant Rana (Founder, Elite Coders)'
      ]
    }
  },
  {
    id: 'iitb-ambassador',
    title: 'Techfest College Ambassador',
    organizer: 'IIT Bombay',
    date: '2026',
    role: 'College Ambassador',
    certificateType: 'Appreciation',
    scope: 'Asia\'s Largest Science & Tech Festival',
    highlight: 'Ranked under 2000 in leadership & community outreach.',
    description: 'Selected and served as a College Ambassador representing Saveetha Engineering College at Techfest, IIT Bombay, securing an ambassador rank under 2000.',
    certificateImg: '/iitb_techfest.png',
    colorClass: 'bg-pink',
    stats: [{ label: 'Outreach Rank', value: 'Under 2000' }],
    certificateDetails: {
      wording: 'Certificate of Appreciation for Afifa A acknowledging their participation as a College Ambassador at Techfest, IIT Bombay with a rank under 2000.',
      authority: [
        'Nagendra R. Velaga (Faculty Advisor, Techfest IIT Bombay)',
        'Ishan Patni (Overall Coordinator, Techfest IIT Bombay)'
      ],
      credentialId: 'IITB Techfest Rank < 2000'
    }
  },
  {
    id: 'hack-bangalore',
    title: 'Hack With Bangalore 2.0',
    organizer: 'Devnovate & HackWithIndia',
    date: 'March 28, 2026',
    role: 'Event Volunteer',
    certificateType: 'Achievement',
    scope: '24-Hour Physical Hackathon',
    highlight: 'Contributed to operations, coordination, and developer support.',
    description: 'Awarded Certificate of Achievement for invaluable contribution as a volunteer during Hack With Bangalore 2.0. Recognized for dedication, initiative, and spirit of service.',
    certificateImg: '/hack_with_bangalore.png',
    colorClass: 'bg-blue',
    certificateDetails: {
      wording: 'Certificate of Achievement proudly presented to Afifa A in recognition of their invaluable contribution as a volunteer at HACK WITH BANGALORE 2.0 on 28th March 2026. Their dedication, initiative, and spirit of service played a vital role in the success of the event.',
      authority: [
        'Aviral Bhardwaj (Founder, HackWithIndia)'
      ]
    }
  },
  {
    id: 'vibe-india',
    title: 'Vibe With India Hackathon',
    organizer: 'Devnovate & HackWithIndia',
    date: 'March 20, 2026',
    role: 'Hackathon Competitor',
    certificateType: 'Participation',
    scope: 'Virtual Hackathon',
    highlight: 'Showcased technical development skills & rapid prototyping.',
    description: 'Participated in the Virtual Hackathon Vibe With India, recognized for commitment to excellence, technical skills, and dedication shown during the intensive developer challenge.',
    certificateImg: '/vibe_with_india.png',
    colorClass: 'bg-green',
    certificateDetails: {
      wording: 'Certificate of Participation proudly presented to Afifa A in recognition of their participation in Virtual Hackathon VIBE WITH INDIA, held on 20th March 2026. Their dedication and skill showcased during this event reflect their unwavering commitment to excellence.',
      authority: [
        'Aviral Bhardwaj (Founder, HackWithIndia)'
      ]
    }
  },
  {
    id: 'ey-techathon',
    title: 'EY Techathon 6.0',
    organizer: 'Ernst & Young (EY)',
    date: '2026',
    role: 'Participant',
    certificateType: 'Participation',
    scope: 'Corporate Solution Challenge',
    highlight: 'Advanced and submitted Executive Summary in Round 1.',
    description: 'Successfully participated in Round 1: Executive Summary Submission of EY Techathon 6.0, analyzing complex business use-cases and compiling tech solutions.',
    certificateImg: '/ey_techathon.png',
    colorClass: 'bg-yellow',
    certificateDetails: {
      wording: 'This is to certify that Afifa A from Saveetha Engineering College has participated in Round 1: Executive Summary Submission of EY Techathon 6.0 organised by EY.',
      authority: [
        'EY Organising Committee'
      ],
      roundDetail: 'Round 1: Executive Summary'
    }
  },
  {
    id: 'hp-power-lab',
    title: 'HP Power Lab 2.0',
    organizer: 'Hindustan Petroleum Corp Ltd.',
    date: '2026',
    role: 'Participant',
    certificateType: 'Participation',
    scope: 'Technical Assessment Challenge',
    highlight: 'Cleared and participated in Round 1 Online Assessment.',
    description: 'Competed in Round 1: Online Assessment of the HP Power Lab 2.0 challenge, demonstrating logic, problem solving, and analytical capacities.',
    certificateImg: '/hp_power_lab.png',
    colorClass: 'bg-pink',
    certificateDetails: {
      wording: 'This is to certify that Afifa A from Saveetha Engineering College has participated in Round 1: Online Assessment (Participate and earn Participation Certificate) of HP Power Lab 2.0 organised by Hindustan Petroleum Corporation Ltd.',
      authority: [
        'Hindustan Petroleum Corp Ltd. Organising Team'
      ],
      roundDetail: 'Round 1: Online Assessment'
    }
  },
  {
    id: 'nation-building',
    title: 'NationBuilding Case Study',
    organizer: 'Nation With NAMO',
    date: '2026',
    role: 'Participant',
    certificateType: 'Participation',
    scope: 'National Case Study Quiz',
    highlight: 'Participated in the Online Quiz Round of Case Study Competition.',
    description: 'Participated in the Online Quiz Round of the NationBuilding Case Study Competition 2026, demonstrating critical analytical skills for public policy growth.',
    certificateImg: '/nation_building.png',
    colorClass: 'bg-purple',
    certificateDetails: {
      wording: 'This is proudly presented to Afifa A for participating in the Online Quiz Round of NationBuilding Case Study Competition 2026.',
      authority: [
        'Nation With NAMO Organising Board'
      ],
      roundDetail: 'Online Quiz Round'
    }
  }
];

const Competitions = () => {
  const [selectedComp, setSelectedComp] = useState<Competition | null>(null);
  const [viewMode, setViewMode] = useState<'image' | 'digital'>('digital');
  const [imageError, setImageError] = useState(false);

  const openCertificate = (comp: Competition) => {
    setSelectedComp(comp);
    setViewMode('digital'); // Default to digital copy as fallback & clean high-res view
    setImageError(false);
  };

  return (
    <section id="competitions" className="container" style={{ padding: '4rem 0' }}>
      <style>{`
        .competitions-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          margin-top: 3rem;
        }
        @media (min-width: 768px) {
          .competitions-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 992px) {
          .competitions-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .comp-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          transition: all 0.2s ease-out;
          cursor: pointer;
        }
        .comp-card:hover {
          transform: translateY(-5px);
        }
        .comp-stats-wrapper {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-top: auto;
          padding-top: 1rem;
          border-top: 1.5px dashed var(--black);
        }
        .cert-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.82);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 1rem;
        }
        .cert-modal-container {
          width: 100%;
          max-width: 750px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
        }
        .cert-digital-frame {
          border: 15px double var(--black);
          background-color: #fffbf4;
          padding: 2.5rem;
          box-shadow: inset 0 0 40px rgba(0,0,0,0.05);
          position: relative;
          color: #1e293b;
          font-family: 'Georgia', serif;
          text-align: center;
        }
        .cert-digital-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 64px;
          height: 64px;
          border-radius: 50%;
          border: 3px solid var(--black);
          box-shadow: 2px 2px 0px var(--black);
          margin-bottom: 1.5rem;
        }
      `}</style>

      {/* Section Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="neo-box bg-purple"
        style={{
          textAlign: 'center',
          padding: '1.2rem',
          marginBottom: '2.5rem',
          fontSize: '2.2rem',
          display: 'block',
          width: '100%',
          boxSizing: 'border-box',
          letterSpacing: '-0.5px'
        }}
      >
        Hackathons & Competitions
      </motion.h2>

      {/* High-Impact Statistics Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', marginBottom: '3rem' }}>
        <div className="neo-box bg-yellow" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: '3px 3px 0 var(--black)' }}>
          <Trophy size={36} color="var(--black)" />
          <div>
            <h4 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '900' }}>8+ Major</h4>
            <span style={{ fontSize: '0.8rem', fontWeight: 'bold', opacity: 0.8 }}>Events Competed</span>
          </div>
        </div>
        <div className="neo-box bg-pink" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: '3px 3px 0 var(--black)' }}>
          <Users size={36} color="var(--black)" />
          <div>
            <h4 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '900' }}>7,500+</h4>
            <span style={{ fontSize: '0.8rem', fontWeight: 'bold', opacity: 0.8 }}>Global Competitors</span>
          </div>
        </div>
        <div className="neo-box bg-green" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: '3px 3px 0 var(--black)' }}>
          <UserCheck size={36} color="var(--black)" />
          <div>
            <h4 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '900' }}>IIT & MNCs</h4>
            <span style={{ fontSize: '0.8rem', fontWeight: 'bold', opacity: 0.8 }}>Top-Tier Hosts</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', fontWeight: 'bold', opacity: 0.8, justifyContent: 'center', marginBottom: '2rem' }}>
        <Sparkles size={16} />
        <span>Click any hackathon card below to view verified certificates and accomplishment details.</span>
      </div>

      {/* Grid of Hackathon Cards */}
      <div className="competitions-grid">
        {COMPETITIONS.map((comp) => (
          <motion.div
            key={comp.id}
            onClick={() => openCertificate(comp)}
            className={`neo-box comp-card bg-white`}
            style={{
              border: '3px solid var(--black)',
              boxShadow: '4px 4px 0px var(--black)',
              padding: 0
            }}
            whileHover={{ y: -5, boxShadow: '7px 7px 0px var(--black)' }}
          >
            {/* Header Color Tag */}
            <div className={comp.colorClass} style={{
              padding: '1rem 1.25rem',
              borderBottom: '3px solid var(--black)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ fontSize: '0.72rem', fontFamily: 'monospace', fontWeight: '900', letterSpacing: '1px', textTransform: 'uppercase', color: '#000000', opacity: 0.8 }}>
                {comp.date} • {comp.certificateType}
              </span>
              <Trophy size={14} color="var(--black)" />
            </div>

            {/* Content Body */}
            <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 'bold', color: 'var(--blue)', marginBottom: '0.2rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {comp.organizer}
              </span>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '900', margin: '0 0 0.5rem 0', color: 'var(--black)', lineHeight: '1.3' }}>
                {comp.title}
              </h3>
              
              <div className="neo-box bg-white" style={{
                padding: '0.35rem 0.65rem',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                border: '1.5px solid var(--black)',
                boxShadow: '2px 2px 0px var(--black)',
                alignSelf: 'flex-start',
                marginBottom: '1rem',
                color: '#1e293b'
              }}>
                {comp.role} {comp.team && `• Team ${comp.team}`}
              </div>

              <p style={{ fontSize: '0.88rem', lineHeight: '1.5', color: '#475569', margin: '0 0 1.25rem 0', flex: 1 }}>
                {comp.highlight}
              </p>

              {/* Stats badges */}
              {comp.scope && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', color: '#1e293b', fontWeight: 'bold', padding: '0.35rem 0.5rem', border: '1.5px solid var(--black)', borderRadius: '4px', backgroundColor: '#f8fafc', width: 'fit-content' }}>
                  <Award size={12} />
                  <span>{comp.scope}</span>
                </div>
              )}

              {/* View credential button CTA */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--black)', marginTop: '1.25rem', alignSelf: 'flex-end', borderBottom: '2px solid var(--black)' }}>
                <span>View Certificate</span>
                <ExternalLink size={12} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox / High-Fidelity Certificate Modal */}
      <AnimatePresence>
        {selectedComp && (
          <div className="cert-modal-overlay" onClick={() => setSelectedComp(null)}>
            <motion.div
              className="cert-modal-container"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="neo-box bg-white" style={{ border: '3px solid var(--black)', boxShadow: '8px 8px 0px var(--black)', overflow: 'hidden' }}>
                
                {/* Modal Tabs Header */}
                <div className="bg-yellow" style={{ padding: '0.75rem 1.25rem', borderBottom: '3px solid var(--black)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      onClick={() => setViewMode('digital')}
                      className="neo-box"
                      style={{
                        padding: '0.3rem 0.8rem',
                        fontSize: '0.78rem',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        boxShadow: viewMode === 'digital' ? '1px 1px 0px var(--black)' : '3px 3px 0px var(--black)',
                        transform: viewMode === 'digital' ? 'translate(2px, 2px)' : 'none',
                        backgroundColor: viewMode === 'digital' ? 'var(--green)' : 'var(--white)',
                        color: '#000000'
                      }}
                    >
                      Verified Digital Copy
                    </button>
                    <button
                      onClick={() => setViewMode('image')}
                      className="neo-box"
                      style={{
                        padding: '0.3rem 0.8rem',
                        fontSize: '0.78rem',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        boxShadow: viewMode === 'image' ? '1px 1px 0px var(--black)' : '3px 3px 0px var(--black)',
                        transform: viewMode === 'image' ? 'translate(2px, 2px)' : 'none',
                        backgroundColor: viewMode === 'image' ? 'var(--green)' : 'var(--white)',
                        color: '#000000'
                      }}
                    >
                      Original Certificate Scan
                    </button>
                  </div>

                  <button
                    onClick={() => setSelectedComp(null)}
                    className="neo-box bg-pink"
                    style={{
                      padding: '0.3rem 0.7rem',
                      fontSize: '0.78rem',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      boxShadow: '2px 2px 0 var(--black)'
                    }}
                  >
                    ✕ Close
                  </button>
                </div>

                {/* Modal View Content */}
                <div style={{ padding: '1.5rem', backgroundColor: '#f1f5f9' }}>
                  {viewMode === 'image' ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px', backgroundColor: '#ffffff', padding: '1rem', border: '3px solid var(--black)' }}>
                      {!imageError ? (
                        <img
                          src={selectedComp.certificateImg}
                          alt={selectedComp.title}
                          onError={() => setImageError(true)}
                          style={{ maxWidth: '100%', maxHeight: '60vh', objectFit: 'contain' }}
                        />
                      ) : (
                        <div style={{ textAlign: 'center', padding: '2rem' }}>
                          <ShieldAlert size={48} color="red" style={{ marginBottom: '1rem', marginLeft: 'auto', marginRight: 'auto' }} />
                          <h4 style={{ margin: '0 0 0.5rem 0', fontWeight: '900', color: 'var(--black)' }}>Original certificate scan offline</h4>
                          <p style={{ margin: '0 0 1.5rem 0', fontSize: '0.88rem', color: '#475569', maxWidth: '380px' }}>
                            The certificate image file has not been copied to assets yet. Please inspect the verified digital copy!
                          </p>
                          <button
                            onClick={() => setViewMode('digital')}
                            className="neo-btn bg-blue"
                            style={{ padding: '0.4rem 1.2rem', fontSize: '0.85rem' }}
                          >
                            Show Digital Copy
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* High-Fidelity CSS Certificate Template */
                    <div className="cert-digital-frame">
                      {/* Gold ribbon header */}
                      <div className="cert-digital-badge" style={{ backgroundColor: selectedComp.colorClass === 'bg-yellow' ? 'var(--yellow)' : 'var(--blue)' }}>
                        <Trophy size={30} color="var(--black)" />
                      </div>

                      <h4 style={{ fontSize: '0.8rem', letterSpacing: '3px', fontWeight: '900', textTransform: 'uppercase', margin: '0 0 0.5rem 0', opacity: 0.8 }}>
                        IIT & Corporate Verified Credential
                      </h4>
                      
                      <h2 style={{ fontSize: '2rem', fontWeight: 'bold', fontFamily: "'Georgia', serif", borderBottom: '2px solid var(--black)', paddingBottom: '0.5rem', margin: '0 auto 1.5rem auto', maxWidth: '500px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        Certificate of {selectedComp.certificateType}
                      </h2>

                      <span style={{ fontSize: '0.9rem', fontStyle: 'italic', display: 'block', marginBottom: '0.5rem' }}>
                        This credential confirms that
                      </span>

                      <h3 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--blue)', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.25rem', width: 'fit-content', margin: '0 auto 1.25rem auto', fontFamily: "'Georgia', serif" }}>
                        AFIFA A
                      </h3>

                      <p style={{ fontSize: '0.95rem', lineHeight: '1.7', margin: '0 auto 1.5rem auto', maxWidth: '550px', fontStyle: 'italic' }}>
                        {selectedComp.certificateDetails.wording}
                      </p>

                      {/* Verified Badge info */}
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', marginTop: '2rem', borderTop: '2px dashed var(--black)', paddingTop: '1.5rem' }}>
                        
                        {/* QR Code and Authority Signatures */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem' }}>
                          <QrCode size={48} color="var(--black)" />
                          <span style={{ fontSize: '0.62rem', fontFamily: 'monospace', opacity: 0.6 }}>VERIFY_SECURE_QR</span>
                        </div>

                        <div style={{ flex: 1, minWidth: '220px', textAlign: 'left' }}>
                          <span style={{ fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase', opacity: 0.5, display: 'block', marginBottom: '0.5rem' }}>
                            ISSUING AUTHORITY SIGNATORIES:
                          </span>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                            {selectedComp.certificateDetails.authority.map((auth, idx) => (
                              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem' }}>
                                <CheckCircle size={12} color="var(--green)" />
                                <span>{auth}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>

                      {/* Cred ID details */}
                      {selectedComp.certificateDetails.credentialId && (
                        <div style={{ marginTop: '1.5rem', fontSize: '0.68rem', opacity: 0.5, fontFamily: 'monospace' }}>
                          CREDENTIAL ID: {selectedComp.certificateDetails.credentialId.toUpperCase()}
                        </div>
                      )}

                    </div>
                  )}

                  {/* Context Info Box */}
                  <div className="neo-box bg-white" style={{
                    marginTop: '1.5rem',
                    padding: '1.25rem',
                    border: '2px solid var(--black)',
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'start'
                  }}>
                    <Info size={20} color="var(--blue)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <h4 style={{ margin: '0 0 0.25rem 0', fontSize: '0.9rem', fontWeight: '900', color: 'var(--black)' }}>Hackathon Background & Impact</h4>
                      <p style={{ margin: 0, fontSize: '0.85rem', lineHeight: '1.5', color: '#475569' }}>
                        {selectedComp.description}
                      </p>
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Competitions;
