import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FaBuilding, FaGraduationCap, FaCheckCircle } from 'react-icons/fa';
import { content } from '../../data/content';
import styles from './Experience.module.css';

const Experience = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <section id="experience" className={styles.experience} ref={containerRef}>
            <div className={styles.container}>
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.title}
                >
                    Education & Work Experience
                </motion.h2>

                <div className={styles.timeline}>
                    {/* Animated Progress Line */}
                    <div className={styles.lineContainer}>
                        <div className={styles.lineBackground}></div>
                        <motion.div
                            className={styles.lineProgress}
                            style={{ scaleY }}
                        ></motion.div>
                    </div>

                    {content.timeline.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{
                                duration: 0.8,
                                delay: index * 0.15,
                                type: "spring",
                                stiffness: 100
                            }}
                            className={`${styles.timelineItem} ${index % 2 === 0 ? styles.left : styles.right}`}
                        >
                            <div className={styles.content}>
                                <motion.div
                                    className={`${styles.card} ${item.type === 'education' ? styles.educationCard : styles.workCard}`}
                                    whileHover={{
                                        y: -10,
                                        scale: 1.02,
                                        transition: { duration: 0.3 }
                                    }}
                                >
                                    <div className={styles.cardHeader}>
                                        <div className={styles.companyLogo}>
                                            {item.company}
                                        </div>
                                        <span className={`${styles.badge} ${item.type === 'education' ? styles.educationBadge : styles.workBadge}`}>
                                            {item.type === 'education' ? '🎓 Education' : '💼 Work'}
                                        </span>
                                    </div>

                                    <h3 className={styles.role}>{item.role}</h3>
                                    <div className={styles.meta}>
                                        <span className={styles.period}>{item.period}</span>
                                        <span className={styles.location}>📍 {item.location}</span>
                                    </div>

                                    {item.description && (
                                        <ul className={styles.description}>
                                            {item.description.map((desc, i) => (
                                                <motion.li
                                                    key={i}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: i * 0.1 }}
                                                >
                                                    <FaCheckCircle className={styles.checkIcon} />
                                                    {desc}
                                                </motion.li>
                                            ))}
                                        </ul>
                                    )}
                                </motion.div>
                            </div>

                            <motion.div
                                className={styles.iconWrapper}
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.15 + 0.3,
                                    type: "spring",
                                    stiffness: 200
                                }}
                            >
                                <motion.div
                                    className={`${styles.iconCircle} ${item.type === 'education' ? styles.educationIcon : styles.workIcon}`}
                                    whileHover={{
                                        rotate: 360,
                                        scale: 1.2
                                    }}
                                    transition={{ duration: 0.6 }}
                                >
                                    {item.type === 'education' ? <FaGraduationCap /> : <FaBuilding />}
                                </motion.div>
                                <motion.div
                                    className={styles.iconPulse}
                                    animate={{
                                        scale: [1, 1.5, 1],
                                        opacity: [0.5, 0, 0.5]
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                ></motion.div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
