import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaCheck } from 'react-icons/fa';
import { content } from '../../data/content';
import bitmojiImg from '../../assets/bitmoji-meditation.png';
import styles from './Contact.module.css';

const Contact = () => {
    const [emailCopied, setEmailCopied] = useState(false);

    const copyEmail = () => {
        navigator.clipboard.writeText(content.profile.email);
        setEmailCopied(true);
        setTimeout(() => setEmailCopied(false), 2000);
    };

    const socialLinks = [
        {
            name: 'GitHub',
            url: content.profile.social.github,
            icon: FaGithub,
            color: '#ffffff',
            label: 'View my code'
        },
        {
            name: 'LinkedIn',
            url: content.profile.social.linkedin,
            icon: FaLinkedin,
            color: '#0077b5',
            label: 'Connect with me'
        },
        {
            name: 'Email',
            action: copyEmail,
            icon: FaEnvelope,
            color: '#6366f1',
            label: emailCopied ? 'Copied!' : 'Copy email'
        },
    ];

    return (
        <section id="contact" className={styles.contact}>
            {/* Floating Particles */}
            <div className={styles.particlesContainer}>
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className={styles.floatingParticle}
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.2, 0.5, 0.2],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            <div className={styles.container}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className={styles.content}
                >
                    {/* Bitmoji with Pulse Ring */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5, y: -50 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 200 }}
                        className={styles.bitmojiContainer}
                    >
                        <div className={styles.pulseRing}></div>
                        <div className={styles.pulseRing} style={{ animationDelay: '1s' }}></div>
                        <img src={bitmojiImg} alt="Meditation" className={styles.bitmoji} />
                    </motion.div>

                    {/* Availability Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, type: "spring" }}
                        className={styles.availability}
                    >
                        <span className={styles.statusDot}></span>
                        Available for opportunities
                    </motion.div>

                    <motion.h2
                        className={styles.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        Let's Build Something Amazing
                    </motion.h2>

                    <motion.p
                        className={styles.text}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                    >
                        I'm currently seeking new opportunities! Whether you have a groundbreaking project,
                        or just want to chat about tech, I'd love to hear from you.
                    </motion.p>

                    {/* Social Links */}
                    <motion.div
                        className={styles.socialLinks}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 }}
                    >
                        {socialLinks.map((link, index) => (
                            <motion.div
                                key={link.name}
                                initial={{ opacity: 0, scale: 0 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: 0.7 + index * 0.1,
                                    type: "spring",
                                    stiffness: 200
                                }}
                                whileHover={{ scale: 1.1, y: -5 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {link.url ? (
                                    <a
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.socialLink}
                                        style={{ '--link-color': link.color }}
                                    >
                                        <link.icon className={styles.socialIcon} />
                                        <span className={styles.socialLabel}>{link.label}</span>
                                    </a>
                                ) : (
                                    <button
                                        onClick={link.action}
                                        className={styles.socialLink}
                                        style={{ '--link-color': link.color }}
                                    >
                                        {emailCopied ? (
                                            <FaCheck className={styles.socialIcon} />
                                        ) : (
                                            <link.icon className={styles.socialIcon} />
                                        )}
                                        <span className={styles.socialLabel}>{link.label}</span>
                                    </button>
                                )}
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Primary CTA */}
                    <motion.a
                        href={`mailto:${content.profile.email}`}
                        className={styles.emailBtn}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.8, type: "spring" }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <span className={styles.btnText}>Send me a message</span>
                        <span className={styles.btnGlow}></span>
                    </motion.a>

                    {/* Direct Email Display */}
                    <motion.div
                        className={styles.emailDisplay}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 1 }}
                    >
                        <FaEnvelope />
                        <span>{content.profile.email}</span>
                    </motion.div>
                </motion.div>
            </div>

            {/* Gradient Orbs */}
            <div className={styles.gradientOrb1}></div>
            <div className={styles.gradientOrb2}></div>
        </section>
    );
};

export default Contact;
