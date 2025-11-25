import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaArrowDown, FaGithub, FaLinkedin } from 'react-icons/fa';
import { content } from '../../data/content';
import styles from './Hero.module.css';

const Hero = () => {
    const [currentRole, setCurrentRole] = useState(0);
    const roles = ["Software Engineer", "Full-Stack Developer", "Problem Solver", "Tech Enthusiast"];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentRole((prev) => (prev + 1) % roles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const stats = [
        { number: "3+", label: "Years Coding Experience" },
        { number: "10+", label: "Projects Built" },
        { number: "5+", label: "Technologies" },
    ];

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className={styles.hero}>
            {/* Animated Grid Background */}
            <div className={styles.gridBackground}></div>

            <div className={styles.container}>
                <div className={styles.content}>
                    {/* Greeting Badge */}
                    <motion.div
                        className={styles.greetingBadge}
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className={styles.wave}>👋</span>
                        <span>Hello, I'm</span>
                    </motion.div>

                    {/* Name */}
                    <motion.h1
                        className={styles.name}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        {content.profile.name}
                    </motion.h1>

                    {/* Rotating Role */}
                    <div className={styles.roleContainer}>
                        <motion.span className={styles.roleLabel}>I'm a </motion.span>
                        <motion.div
                            className={styles.roleWrapper}
                            key={currentRole}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className={styles.role}>{roles[currentRole]}</span>
                        </motion.div>
                    </div>

                    {/* Tagline */}
                    <motion.p
                        className={styles.tagline}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        {content.profile.tagline}
                    </motion.p>

                    {/* Stats */}
                    <motion.div
                        className={styles.statsGrid}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className={styles.statItem}
                                whileHover={{ scale: 1.05, y: -5 }}
                            >
                                <span className={styles.statNumber}>{stat.number}</span>
                                <span className={styles.statLabel}>{stat.label}</span>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        className={styles.ctaButtons}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        <motion.button
                            className={styles.primaryBtn}
                            onClick={() => scrollToSection('projects')}
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            View My Work
                            <span className={styles.btnShine}></span>
                        </motion.button>
                        <motion.button
                            className={styles.secondaryBtn}
                            onClick={() => scrollToSection('contact')}
                            whileHover={{ scale: 1.05, y: -3 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            Get In Touch
                        </motion.button>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        className={styles.socialLinks}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 1 }}
                    >
                        <motion.a
                            href={content.profile.social.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.socialLink}
                            whileHover={{ scale: 1.2, rotate: 360 }}
                            transition={{ duration: 0.3 }}
                        >
                            <FaGithub />
                        </motion.a>
                        <motion.a
                            href={content.profile.social.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.socialLink}
                            whileHover={{ scale: 1.2, rotate: 360 }}
                            transition={{ duration: 0.3 }}
                        >
                            <FaLinkedin />
                        </motion.a>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    className={styles.scrollIndicator}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, y: [0, 10, 0] }}
                    transition={{
                        opacity: { delay: 1.2 },
                        y: { duration: 1.5, repeat: Infinity }
                    }}
                    onClick={() => scrollToSection('about')}
                >
                    <FaArrowDown />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
