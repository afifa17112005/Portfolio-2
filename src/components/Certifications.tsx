import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Certifications = () => {
    const [selectedImg, setSelectedImg] = useState<string | null>(null);

    const certs = [
        {
            title: 'SQL (Basic) Certificate',
            issuer: 'HackerRank',
            date: 'June 2026',
            link: 'https://www.hackerrank.com/certificates/f964d3c1368d',
            image: '/hackerrank_sql_basic.png'
        },
        {
            title: 'Junior Cybersecurity Analyst Career Path',
            issuer: 'Cisco Networking Academy',
            date: 'May 2026',
            link: 'https://www.credly.com/badges/d9afb54b-de34-463a-a6c4-39cddf3edf0a',
            image: '/cisco_cybersecurity.png'
        },
        {
            title: 'Oracle Cloud Infrastructure AI Foundations Associate',
            issuer: 'Oracle University',
            date: 'June 2026',
            image: '/oracle_ai.png'
        },
        {
            title: 'Forward',
            issuer: 'McKinsey.org',
            date: 'June 2026',
            image: '/mckinsey_forward.png'
        },
        {
            title: 'Principles of Generative AI Certification',
            issuer: 'Infosys Springboard',
            date: 'September 2025',
            image: '/infosys_genai.png'
        },
        {
            title: 'Artificial Intelligence Primer Certification',
            issuer: 'Infosys Springboard',
            date: 'October 2025',
            image: '/infosys_ai_primer.png'
        },
        {
            title: 'AWS Cloud Solutions Architect Specialization',
            issuer: 'Amazon Web Services (AWS)',
            date: 'May 2025',
            link: 'https://www.coursera.org/account/accomplishments/specialization/29IGE4D4M30Z',
            image: '/aws_solutions_architect.png'
        },
        {
            title: 'Data Analytics Job Simulation',
            issuer: 'Deloitte (via Forage)',
            date: 'April 2026',
            link: 'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_FgyCX8JMDZSEznk7u_1776960912604_completion_certificate.pdf',
            image: '/deloitte_data_analytics.png'
        }
    ];

    const doubleCerts = [...certs, ...certs];

    return (
        <section id="certifications" className="container" style={{ padding: '4rem 0' }}>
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
                Certifications
            </motion.h2>

            <div className="certifications-container">
                <div className="certifications-track">
                    {doubleCerts.map((cert, idx) => {
                        const certColors = ['bg-yellow', 'bg-blue', 'bg-green', 'bg-pink', 'bg-purple'];
                        const colorClass = certColors[idx % certColors.length];
                        return (
                            <motion.div
                                key={`${cert.title}-${idx}`}
                                initial={{ opacity: 0, rotateY: -90 }}
                                whileInView={{ opacity: 1, rotateY: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: (idx % certs.length) * 0.08, ease: 'easeOut' }}
                                whileHover={{ y: -8, scale: 1.03 }}
                                onClick={() => setSelectedImg(cert.image)}
                                className={`neo-box certification-card square-card ${colorClass}`}
                                style={{ zIndex: doubleCerts.length - idx, cursor: 'pointer' }}
                            >
                                {/* Top 75% - Certificate Image */}
                                <div style={{ height: '75%', width: '100%', overflow: 'hidden', backgroundColor: '#fff', borderBottom: 'var(--border-width) solid var(--black)', position: 'relative' }}>
                                    <img src={cert.image} alt={cert.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                                </div>
                                {/* Bottom 25% - Certificate Details (Centered, no buttons) */}
                                <div style={{ height: '25%', width: '100%', padding: '0.4rem 1rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', boxSizing: 'border-box' }}>
                                    <h3 style={{ fontSize: '0.82rem', fontWeight: 'bold', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%', textAlign: 'center', color: 'var(--black)' }} title={cert.title}>
                                        {cert.title}
                                    </h3>
                                    <p style={{ fontSize: '0.72rem', color: '#334155', fontWeight: '800', margin: '0.15rem 0 0 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%', textAlign: 'center' }}>
                                        {cert.issuer}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImg && (
                    <div 
                        onClick={() => setSelectedImg(null)}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundColor: 'rgba(0, 0, 0, 0.85)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 9999,
                            cursor: 'zoom-out',
                            padding: '2rem'
                        }}
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            style={{
                                position: 'relative',
                                maxWidth: '90%',
                                maxHeight: '90%',
                                backgroundColor: 'var(--white)',
                                border: 'var(--border-width) solid var(--black)',
                                borderRadius: 'var(--border-radius)',
                                boxShadow: '8px 8px 0px var(--black)',
                                overflow: 'hidden',
                                padding: '0.5rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img 
                                src={selectedImg} 
                                alt="Certificate" 
                                style={{ 
                                    maxWidth: '100%', 
                                    maxHeight: '80vh', 
                                    display: 'block', 
                                    objectFit: 'contain' 
                                }} 
                            />
                            <button 
                                onClick={() => setSelectedImg(null)}
                                className="neo-btn bg-pink"
                                style={{
                                    position: 'absolute',
                                    top: '10px',
                                    right: '10px',
                                    padding: '0.3rem 0.6rem',
                                    fontSize: '0.8rem',
                                    cursor: 'pointer'
                                }}
                            >
                                ✕ Close
                            </button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Certifications;
