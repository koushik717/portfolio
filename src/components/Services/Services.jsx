import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaMobileAlt, FaBrain, FaCloud } from 'react-icons/fa';
import { content } from '../../data/content';
import styles from './Services.module.css';

const Services = () => {
    const serviceIcons = [
        { icon: FaLaptopCode, color: '#6366f1' },
        { icon: FaMobileAlt, color: '#a855f7' },
        { icon: FaBrain, color: '#ec4899' },
        { icon: FaCloud, color: '#06b6d4' },
    ];

    return (
        <section className={styles.services}>
            <div className={styles.container}>
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className={styles.title}
                >
                    What I Can Do for You
                </motion.h2>

                <div className={styles.grid}>
                    {content.services.map((service, index) => {
                        const IconComponent = serviceIcons[index].icon;
                        const iconColor = serviceIcons[index].color;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{
                                    delay: index * 0.1,
                                    duration: 0.5,
                                    type: "spring",
                                    stiffness: 100
                                }}
                                whileHover={{
                                    y: -15,
                                    scale: 1.05,
                                    transition: { duration: 0.3 }
                                }}
                                className={styles.card}
                            >
                                <motion.div
                                    className={styles.iconWrapper}
                                    whileHover={{
                                        rotate: [0, -10, 10, -5, 0],
                                        scale: 1.1
                                    }}
                                    transition={{ duration: 0.5 }}
                                    style={{ backgroundColor: iconColor }}
                                >
                                    <IconComponent className={styles.icon} size={40} />
                                </motion.div>
                                <h3 className={styles.serviceTitle}>{service.title}</h3>
                                <p className={styles.description}>{service.description}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Services;
