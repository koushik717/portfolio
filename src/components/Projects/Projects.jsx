import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaStar } from 'react-icons/fa';
import { content } from '../../data/content';
import { getIcon } from '../../utils/iconHelper';
import styles from './Projects.module.css';

const Projects = () => {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    return (
        <section id="projects" className={styles.projects}>
            <div className={styles.container}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className={styles.header}
                >
                    <h2 className={styles.title}>Featured Projects</h2>
                    <p className={styles.subtitle}>Building innovative solutions with cutting-edge technologies</p>
                </motion.div>

                <div className={styles.grid}>
                    {content.projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 60, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{
                                delay: index * 0.1,
                                duration: 0.6,
                                type: "spring",
                                stiffness: 100
                            }}
                            onHoverStart={() => setHoveredIndex(index)}
                            onHoverEnd={() => setHoveredIndex(null)}
                            className={`${styles.card} ${project.featured ? styles.featured : ''}`}
                        >
                            {project.featured && (
                                <motion.div
                                    className={styles.featuredBadge}
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                                >
                                    <FaStar /> Featured
                                </motion.div>
                            )}

                            <motion.div
                                className={styles.imageWrapper}
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.4 }}
                            >
                                <img src={project.image} alt={project.title} className={styles.projectImage} />
                                <motion.div
                                    className={styles.imageOverlay}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <motion.a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.viewProject}
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <FaExternalLinkAlt /> View Project
                                    </motion.a>
                                </motion.div>
                            </motion.div>

                            <motion.div
                                className={styles.cardContent}
                                animate={{
                                    y: hoveredIndex === index ? -5 : 0
                                }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className={styles.cardHeader}>
                                    <h3 className={styles.projectTitle}>{project.title}</h3>
                                    <span className={styles.period}>{project.period}</span>
                                </div>
                                <p className={styles.subtitle}>{project.subtitle}</p>
                                <p className={styles.description}>{project.description}</p>

                                <div className={styles.techStack}>
                                    {project.tech.map((tech, i) => (
                                        <motion.span
                                            key={i}
                                            className={styles.tag}
                                            initial={{ opacity: 0, scale: 0, rotate: -180 }}
                                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                                            viewport={{ once: true }}
                                            transition={{
                                                delay: index * 0.1 + i * 0.05,
                                                type: "spring",
                                                stiffness: 200
                                            }}
                                            whileHover={{
                                                scale: 1.15,
                                                y: -3,
                                                rotate: [0, -5, 5, 0],
                                                transition: { duration: 0.3 }
                                            }}
                                        >
                                            <span className={styles.techIcon}>{getIcon(tech)}</span>
                                            {tech}
                                        </motion.span>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Glow effect on hover */}
                            <AnimatePresence>
                                {hoveredIndex === index && (
                                    <motion.div
                                        className={styles.cardGlow}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
