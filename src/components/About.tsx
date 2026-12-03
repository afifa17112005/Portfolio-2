import { motion } from 'framer-motion';
import { User } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="container" style={{ padding: '4rem 0' }}>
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
                About Me
            </motion.h2>

            <div className="about-grid">
                {/* Left Column: Developer Pass / Student ID Card */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="neo-box bg-yellow"
                    style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2rem', justifyContent: 'space-between', boxSizing: 'border-box' }}
                >
                    <div style={{ width: '100%', textAlign: 'center', borderBottom: '2.5px solid var(--black)', paddingBottom: '0.75rem' }}>
                        <h4 style={{ margin: 0, fontSize: '0.8rem', fontWeight: '900', letterSpacing: '2px', color: 'var(--black)' }}>DEV ID / PASS</h4>
                    </div>

                    <div className="neo-box" style={{ width: '100px', height: '100px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--white)', border: '3px solid var(--black)', boxShadow: '3px 3px 0px var(--black)' }}>
                        <User size={55} color="var(--black)" />
                    </div>

                    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--black)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1.5px dashed var(--black)', paddingBottom: '0.25rem' }}>
                            <span style={{ opacity: 0.7 }}>NAME:</span>
                            <span>AFIFA A.</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1.5px dashed var(--black)', paddingBottom: '0.25rem' }}>
                            <span style={{ opacity: 0.7 }}>ROLE:</span>
                            <span>CS MAJOR</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1.5px dashed var(--black)', paddingBottom: '0.25rem' }}>
                            <span style={{ opacity: 0.7 }}>LEVEL:</span>
                            <span>3RD YEAR</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1.5px dashed var(--black)', paddingBottom: '0.25rem' }}>
                            <span style={{ opacity: 0.7 }}>FOCUS:</span>
                            <span>DATA & AI</span>
                        </div>
                    </div>

                    {/* CSS Barcode graphic */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', marginTop: '0.5rem' }}>
                        <div style={{ display: 'flex', gap: '2px', height: '24px', width: '100%', justifyContent: 'center', opacity: 0.85 }}>
                            <div style={{ width: '3px', backgroundColor: 'var(--black)', height: '100%' }} />
                            <div style={{ width: '1px', backgroundColor: 'var(--black)', height: '100%' }} />
                            <div style={{ width: '4px', backgroundColor: 'var(--black)', height: '100%' }} />
                            <div style={{ width: '2px', backgroundColor: 'var(--black)', height: '100%' }} />
                            <div style={{ width: '1px', backgroundColor: 'var(--black)', height: '100%' }} />
                            <div style={{ width: '3px', backgroundColor: 'var(--black)', height: '100%' }} />
                            <div style={{ width: '5px', backgroundColor: 'var(--black)', height: '100%' }} />
                            <div style={{ width: '2px', backgroundColor: 'var(--black)', height: '100%' }} />
                            <div style={{ width: '4px', backgroundColor: 'var(--black)', height: '100%' }} />
                            <div style={{ width: '1px', backgroundColor: 'var(--black)', height: '100%' }} />
                            <div style={{ width: '3px', backgroundColor: 'var(--black)', height: '100%' }} />
                        </div>
                        <span style={{ fontSize: '0.58rem', fontFamily: 'monospace', marginTop: '0.3rem', opacity: 0.65, letterSpacing: '0.5px' }}>
                            01000111 01001111 01001111 01000111 01001100 01000101
                        </span>
                    </div>
                </motion.div>

                {/* Right Column: Bio Card */}
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="neo-box bg-white" 
                    style={{ padding: '2.5rem', fontSize: '1.08rem', lineHeight: '1.9', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
                >
                    <h3 style={{ fontSize: '1.6rem', fontWeight: '900', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--black)' }}>
                        <span>👋</span> Hey, I'm Afifa!
                    </h3>
                    <p style={{ marginBottom: '1.2rem' }}>
                        I am a <span className="highlight bg-yellow">3rd-year Computer Science student</span> focused on solving real-world problems using <span className="highlight bg-pink">data and AI</span>. Through my AI and digital marketing internships, I have worked on practical use cases where technology meets business needs.
                    </p>
                    <p style={{ marginBottom: '1.2rem' }}>
                        I have built projects such as a bus tracking system to reduce student waiting time and an <span className="highlight bg-green">AI-based nutrition assistant</span> to support better daily decisions. These projects reflect my interest in creating simple, useful solutions rather than complex systems.
                    </p>
                    <p style={{ margin: 0 }}>
                        Currently, I am strengthening my skills in <span className="highlight bg-blue">SQL and data analytics</span>, with a focus on turning data into meaningful insights that drive better decisions.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
