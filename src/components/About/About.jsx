import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaRocket, FaLightbulb, FaAward } from 'react-icons/fa';
import { content } from '../../data/content';
import profileImg from '../../assets/profile.jpg';
import styles from './About.module.css';

const About = () => {
    const highlights = [
        { icon: FaCode, title: "Clean Code", description: "Writing maintainable & scalable solutions" },
        { icon: FaRocket, title: "Fast Delivery", description: "Shipping products efficiently" },
        { icon: FaLightbulb, title: "Innovation", description: "Always learning new technologies" },
        { icon: FaAward, title: "Quality First", description: "Best practices & testing" },
    ];

    const stats = [
        { number: "3+", label: "Years Coding" },
        { number: "10+", label: "Projects Built" },
        { number: "3.7", label: "GPA (Masters)" },
        { number: "24", label: "Technologies" },
    ];

    return (
        <section id="about" className={styles.about}>
            <div className={styles.container}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className={styles.header}
                >
                    <h2 className={styles.title}>About Me</h2>
                    <p className={styles.subtitle}>Passionate about building impactful solutions</p>
                </motion.div>

                <div className={styles.content}>
                    {/* Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -80, rotate: -5 }}
                        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
                        className={styles.imageSection}
                    >
                        <div className={styles.imageWrapper}>
                            <img src={profileImg} alt={content.profile.name} className={styles.profileImage} />
                            <div className={styles.imageGlow}></div>
                        </div>

                        {/* Location Badge */}
                        <motion.div
                            className={styles.locationBadge}
                            whileHover={{ scale: 1.05 }}
                        >
                            <span className={styles.locationIcon}>📍</span>
                            <span>{content.profile.location}</span>
                        </motion.div>
                    </motion.div>

                    {/* Bio & Info */}
                    <div className={styles.textSection}>
                        <motion.div
                            initial={{ opacity: 0, x: 80 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className={styles.bio}
                        >
                            <p className={styles.bioText}>{content.profile.bio}</p>
                            <p className={styles.subBio}>
                                Currently pursuing my M.S. in Computer Science at Indiana University Bloomington,
                                I specialize in building scalable distributed systems and AI-enabled applications.
                            </p>
                        </motion.div>

                        {/* Stats Grid */}
                        <motion.div
                            className={styles.statsGrid}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                        >
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    className={styles.statCard}
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.7 + index * 0.1, type: "spring" }}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                >
                                    <span className={styles.statNumber}>{stat.number}</span>
                                    <span className={styles.statLabel}>{stat.label}</span>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Highlights */}
                        <motion.div
                            className={styles.highlights}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8 }}
                        >
                            {highlights.map((item, index) => (
                                <motion.div
                                    key={index}
                                    className={styles.highlightCard}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.9 + index * 0.1 }}
                                    whileHover={{ x: 10 }}
                                >
                                    <div className={styles.highlightIcon}>
                                        <item.icon />
                                    </div>
                                    <div className={styles.highlightText}>
                                        <h4>{item.title}</h4>
                                        <p>{item.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
