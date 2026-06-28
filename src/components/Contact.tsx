import { motion } from 'framer-motion';
import { useForm, ValidationError } from '@formspree/react';
import { Mail, Linkedin, Github, FileText } from 'lucide-react';

function Contact() {
    const [state, handleSubmit] = useForm('xqejdgpa');

    return (
        <section id="contact" className="container" style={{ padding: '4rem 0' }}>
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="neo-box bg-yellow"
                style={{
                    textAlign: 'center',
                    padding: '1rem',
                    marginBottom: '3rem',
                    fontSize: '2rem',
                    display: 'block',
                    width: '100%',
                    boxSizing: 'border-box'
                }}
            >
                Get in Touch
            </motion.h2>

            <div className="contact-grid">
                {/* Left Column: Info & Social Links */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="contact-info-card"
                >
                    <div className="neo-box bg-pink" style={{ padding: '2rem' }}>
                        <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>Let's Collaborate!</h3>
                        <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: '#334155' }}>
                            I'm always open to discussing new projects, creative ideas, or opportunities in data analytics, AI, and software engineering. Drop me a line, and let's build something amazing together!
                        </p>
                    </div>

                    <div className="contact-social-buttons">
                        <motion.a 
                            href="mailto:afifa17112005@gmail.com"
                            whileHover={{ scale: 1.02, x: -2, y: -2, boxShadow: '8px 8px 0px var(--black)' }}
                            whileTap={{ scale: 0.98, x: 2, y: 2, boxShadow: '0px 0px 0px var(--black)' }}
                            className="neo-box bg-yellow contact-social-btn"
                        >
                            <Mail size={22} />
                            <span>afifa17112005@gmail.com</span>
                        </motion.a>

                        <motion.a 
                            href="https://www.linkedin.com/in/afifa-a-7788362a7/" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.02, x: -2, y: -2, boxShadow: '8px 8px 0px var(--black)' }}
                            whileTap={{ scale: 0.98, x: 2, y: 2, boxShadow: '0px 0px 0px var(--black)' }}
                            className="neo-box bg-blue contact-social-btn"
                        >
                            <Linkedin size={22} />
                            <span>Connect on LinkedIn</span>
                        </motion.a>

                        <motion.a 
                            href="https://github.com/afifa17112005" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.02, x: -2, y: -2, boxShadow: '8px 8px 0px var(--black)' }}
                            whileTap={{ scale: 0.98, x: 2, y: 2, boxShadow: '0px 0px 0px var(--black)' }}
                            className="neo-box bg-purple contact-social-btn"
                        >
                            <Github size={22} />
                            <span>Follow on GitHub</span>
                        </motion.a>

                        <motion.a 
                            href="https://drive.google.com/file/d/1BbYzAys2MDaNGG0SstFTKqi3_k32giTW/view?usp=drive_link" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.02, x: -2, y: -2, boxShadow: '8px 8px 0px var(--black)' }}
                            whileTap={{ scale: 0.98, x: 2, y: 2, boxShadow: '0px 0px 0px var(--black)' }}
                            className="neo-box bg-green contact-social-btn"
                        >
                            <FileText size={22} />
                            <span>View My Resume</span>
                        </motion.a>
                    </div>
                </motion.div>

                {/* Right Column: Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="neo-box bg-white"
                    style={{ padding: '2.5rem', width: '100%', boxSizing: 'border-box' }}
                >
                    {state.succeeded ? (
                        <div style={{ textAlign: 'center', padding: '2rem' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Thanks — message sent!</h3>
                            <p style={{ fontSize: '1.05rem', color: '#475569' }}>I will get back to you soon.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {/* Honeypot field for spam bots */}
                            <input type="text" name="_gotcha" style={{ display: 'none' }} />

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="name" style={{ fontWeight: 'bold' }}>Name</label>
                                <input 
                                    name="name" 
                                    type="text" 
                                    id="name" 
                                    placeholder="John Doe" 
                                    required 
                                    className="contact-input" 
                                />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="email" style={{ fontWeight: 'bold' }}>Email</label>
                                <input 
                                    name="email" 
                                    type="email" 
                                    id="email" 
                                    placeholder="john@example.com" 
                                    required 
                                    className="contact-input" 
                                />
                                <ValidationError prefix="Email" field="email" errors={state.errors} />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="message" style={{ fontWeight: 'bold' }}>Message</label>
                                <textarea 
                                    name="message" 
                                    id="message" 
                                    rows={5} 
                                    placeholder="Hello!" 
                                    required 
                                    className="contact-textarea" 
                                    style={{ resize: 'vertical' }}
                                ></textarea>
                                <ValidationError prefix="Message" field="message" errors={state.errors} />
                            </div>

                            <button 
                                type="submit" 
                                disabled={state.submitting} 
                                className="neo-btn bg-blue" 
                                style={{ fontSize: '1.1rem', padding: '1rem', marginTop: '1rem', cursor: 'pointer' }}
                            >
                                {state.submitting ? 'Sending…' : 'Send Message'}
                            </button>
                            {state.errors && (
                                <div style={{ color: 'red', marginTop: 8 }}>Submission failed. Please try again.</div>
                            )}
                        </form>
                    )}
                </motion.div>
            </div>
        </section>
    );
}

export default Contact;
