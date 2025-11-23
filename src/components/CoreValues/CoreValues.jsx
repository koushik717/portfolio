import React from 'react';
import { motion } from 'framer-motion';
import { content } from '../../data/content';
import profileImg from '../../assets/profile.jpg';
import styles from './CoreValues.module.css';

const CoreValues = () => {
    return (
        <section className={styles.coreValues}>
            <div className={styles.container}>
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={styles.title}
                >
                    Core Values
                </motion.h2>

                <div className={styles.grid}>
                    {/* Center Avatar */}
                    <div className={styles.avatarContainer}>
                        <div className={styles.avatarWrapper}>
                            <img src={profileImg} alt="Profile" className={styles.avatar} />
                        </div>
                        <div className={styles.glow}></div>
                    </div>

                    {content.coreValues.map((value, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`${styles.card} ${styles[`card${index + 1}`]}`}
                        >
                            <div className={styles.emoji}>{value.emoji}</div>
                            <h3 className={styles.valueTitle}>{value.title}</h3>
                            <p className={styles.description}>{value.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CoreValues;
