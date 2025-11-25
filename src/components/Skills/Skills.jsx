import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaTrophy, FaFire } from 'react-icons/fa';
import { content } from '../../data/content';
import { getIcon } from '../../utils/iconHelper';
import styles from './Skills.module.css';

const Skills = () => {
    const [hoveredSkill, setHoveredSkill] = useState(null);
    const [stats, setStats] = useState({ expert: 0, advanced: 0, proficient: 0, total: 0 });

    useEffect(() => {
        const expert = content.skills.filter(s => s.level >= 90).length;
        const advanced = content.skills.filter(s => s.level >= 80 && s.level < 90).length;
        const proficient = content.skills.filter(s => s.level < 80).length;

        // Animated counter
        let count = 0;
        const interval = setInterval(() => {
            count++;
            setStats({
                expert: Math.min(count, expert),
                advanced: Math.min(count, advanced),
                proficient: Math.min(count, proficient),
                total: Math.min(count, content.skills.length)
            });
            if (count >= content.skills.length) clearInterval(interval);
        }, 30);

        return () => clearInterval(interval);
    }, []);

    const skillsRow1 = [...content.skills, ...content.skills];
    const skillsRow2 = [...content.skills.slice().reverse(), ...content.skills.slice().reverse()];

    const getCategoryColor = (category) => {
        switch (category) {
            case 'Expert': return '#f59e0b';
            case 'Advanced': return '#6366f1';
            case 'Proficient': return '#10b981';
            default: return '#6366f1';
        }
    };

    const getCategoryIcon = (category) => {
        switch (category) {
            case 'Expert': return <FaTrophy />;
            case 'Advanced': return <FaFire />;
            case 'Proficient': return <FaStar />;
            default: return <FaStar />;
        }
    };

    return (
        <section id="skills" className={styles.skills}>
            <div className={styles.container}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className={styles.header}
                >
                    <h2 className={styles.title}>Tech Stack Mastery</h2>
                    <p className={styles.subtitle}>Hover to reveal liquid proficiency levels • {stats.total}+ Technologies</p>

                    {/* Stats Dashboard */}
                    <motion.div
                        className={styles.statsBar}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <div className={styles.statItem} style={{ '--stat-color': '#f59e0b' }}>
                            <FaTrophy className={styles.statIcon} />
                            <span className={styles.statNumber}>{stats.expert}</span>
                            <span className={styles.statLabel}>Expert</span>
                        </div>
                        <div className={styles.statItem} style={{ '--stat-color': '#6366f1' }}>
                            <FaFire className={styles.statIcon} />
                            <span className={styles.statNumber}>{stats.advanced}</span>
                            <span className={styles.statLabel}>Advanced</span>
                        </div>
                        <div className={styles.statItem} style={{ '--stat-color': '#10b981' }}>
                            <FaStar className={styles.statIcon} />
                            <span className={styles.statNumber}>{stats.proficient}</span>
                            <span className={styles.statLabel}>Proficient</span>
                        </div>
                    </motion.div>
                </motion.div>

                <div className={styles.marqueeContainer}>
                    {[skillsRow1, skillsRow2].map((row, rowIndex) => (
                        <div key={rowIndex} className={styles.marqueeRow}>
                            <motion.div
                                className={styles.marqueeContent}
                                animate={{ x: rowIndex === 0 ? [0, -1920] : [-1920, 0] }}
                                transition={{
                                    duration: rowIndex === 0 ? 50 : 60,
                                    repeat: Infinity,
                                    ease: "linear"
                                }}
                            >
                                {row.map((skill, index) => {
                                    const skillId = `row${rowIndex}-${index}`;
                                    const isHovered = hoveredSkill === skillId;

                                    return (
                                        <motion.div
                                            key={skillId}
                                            className={styles.skillCard}
                                            onHoverStart={() => setHoveredSkill(skillId)}
                                            onHoverEnd={() => setHoveredSkill(null)}
                                            whileHover={{
                                                scale: 1.12,
                                                y: -18,
                                                zIndex: 50,
                                                transition: { duration: 0.3, type: "spring" }
                                            }}
                                            style={{ '--category-color': getCategoryColor(skill.category) }}
                                        >
                                            {/* Category Badge */}
                                            <div
                                                className={styles.categoryBadge}
                                                style={{ background: getCategoryColor(skill.category) }}
                                            >
                                                {getCategoryIcon(skill.category)}
                                            </div>

                                            {/* Liquid Fill Effect - Only render when hovered to save performance */}
                                            <motion.div
                                                className={styles.liquidFill}
                                                initial={{ height: 0 }}
                                                animate={{
                                                    height: isHovered ? `${skill.level}%` : 0
                                                }}
                                                transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
                                                style={{
                                                    background: `linear-gradient(180deg, ${getCategoryColor(skill.category)}dd, ${getCategoryColor(skill.category)})`
                                                }}
                                            >
                                                {isHovered && (
                                                    <>
                                                        <div className={styles.wave}></div>
                                                        <div className={styles.wave} style={{ animationDelay: '-0.5s', opacity: 0.7 }}></div>
                                                        <div className={styles.wave} style={{ animationDelay: '-1s', opacity: 0.5 }}></div>
                                                    </>
                                                )}
                                            </motion.div>

                                            {/* Content */}
                                            <div className={styles.skillContent}>
                                                <div className={styles.skillIcon}>{getIcon(skill.name)}</div>
                                                <span className={styles.skillName}>{skill.name}</span>
                                            </div>

                                            {/* Enhanced Tooltip */}
                                            <AnimatePresence>
                                                {isHovered && (
                                                    <motion.div
                                                        className={styles.tooltip}
                                                        initial={{ opacity: 0, y: 15, scale: 0.9 }}
                                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                                                        transition={{ type: "spring", stiffness: 300 }}
                                                        style={{ borderColor: getCategoryColor(skill.category) }}
                                                    >
                                                        <div className={styles.tooltipCategory}>{skill.category}</div>
                                                        <div className={styles.tooltipLevel}>{skill.level}%</div>
                                                        <div className={styles.tooltipYears}>{skill.years} {skill.years === 1 ? 'year' : 'years'}</div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>

                                            {/* Particle Burst - Reduced count for performance */}
                                            <AnimatePresence>
                                                {isHovered && (
                                                    <>
                                                        {[...Array(6)].map((_, i) => (
                                                            <motion.div
                                                                key={i}
                                                                className={styles.particle}
                                                                style={{ background: getCategoryColor(skill.category) }}
                                                                initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                                                                animate={{
                                                                    scale: [0, 1, 0.5, 0],
                                                                    x: Math.cos((i / 6) * Math.PI * 2) * 60,
                                                                    y: Math.sin((i / 6) * Math.PI * 2) * 60,
                                                                    opacity: [1, 0.8, 0.4, 0]
                                                                }}
                                                                exit={{ scale: 0, opacity: 0 }}
                                                                transition={{
                                                                    duration: 0.6,
                                                                    ease: "easeOut",
                                                                    delay: i * 0.02
                                                                }}
                                                            />
                                                        ))}
                                                    </>
                                                )}
                                            </AnimatePresence>

                                            {/* Sparkle Effect - Reduced count */}
                                            <AnimatePresence>
                                                {isHovered && (
                                                    <>
                                                        {[...Array(3)].map((_, i) => (
                                                            <motion.div
                                                                key={`sparkle-${i}`}
                                                                className={styles.sparkle}
                                                                style={{
                                                                    top: `${Math.random() * 100}%`,
                                                                    left: `${Math.random() * 100}%`,
                                                                }}
                                                                initial={{ scale: 0, rotate: 0 }}
                                                                animate={{
                                                                    scale: [0, 1, 0],
                                                                    rotate: 360,
                                                                    opacity: [0, 1, 0]
                                                                }}
                                                                transition={{
                                                                    duration: 1,
                                                                    delay: i * 0.1,
                                                                    repeat: Infinity
                                                                }}
                                                            >
                                                                ✨
                                                            </motion.div>
                                                        ))}
                                                    </>
                                                )}
                                            </AnimatePresence>
                                        </motion.div>
                                    );
                                })}
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
