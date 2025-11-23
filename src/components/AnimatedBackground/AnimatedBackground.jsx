import React, { useEffect, useState } from 'react';
import { FaReact, FaNodeJs, FaPython, FaAws, FaDocker, FaGithub, FaJava, FaJs } from 'react-icons/fa';
import { SiMongodb, SiRedis, SiKubernetes, SiTensorflow, SiDjango, SiFastapi } from 'react-icons/si';
import styles from './AnimatedBackground.module.css';

const AnimatedBackground = () => {
    const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({
                x: e.clientX / window.innerWidth,
                y: e.clientY / window.innerHeight
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const floatingSkills = [
        { Icon: FaReact, color: '#61DAFB', delay: 0 },
        { Icon: FaNodeJs, color: '#339933', delay: 2 },
        { Icon: FaPython, color: '#3776AB', delay: 4 },
        { Icon: FaAws, color: '#FF9900', delay: 1 },
        { Icon: FaDocker, color: '#2496ED', delay: 3 },
        { Icon: FaGithub, color: '#ffffff', delay: 5 },
        { Icon: FaJava, color: '#f89820', delay: 1.5 },
        { Icon: FaJs, color: '#F7DF1E', delay: 3.5 },
        { Icon: SiMongodb, color: '#47A248', delay: 2.5 },
        { Icon: SiRedis, color: '#DC382D', delay: 4.5 },
        { Icon: SiKubernetes, color: '#326CE5', delay: 0.5 },
        { Icon: SiTensorflow, color: '#FF6F00', delay: 3 },
        { Icon: SiDjango, color: '#092E20', delay: 1 },
        { Icon: SiFastapi, color: '#009688', delay: 2.5 },
    ];

    return (
        <div className={styles.background}>
            {/* Dark gradient base */}
            <div className={styles.darkBase}></div>

            {/* Interactive gradient orbs */}
            <div
                className={styles.orb1}
                style={{
                    transform: `translate(calc(-50% + ${mousePos.x * 50}px), calc(-50% + ${mousePos.y * 50}px))`
                }}
            ></div>
            <div
                className={styles.orb2}
                style={{
                    transform: `translate(calc(-50% + ${mousePos.x * -60}px), calc(-50% + ${mousePos.y * 60}px))`
                }}
            ></div>
            <div
                className={styles.orb3}
                style={{
                    transform: `translate(calc(-50% + ${mousePos.x * 30}px), calc(-50% + ${mousePos.y * -30}px))`
                }}
            ></div>

            {/* Floating tech skills */}
            <div className={styles.floatingSkills}>
                {floatingSkills.map((skill, index) => {
                    const Icon = skill.Icon;
                    const positions = [
                        { top: '10%', left: '15%' },
                        { top: '20%', right: '20%' },
                        { top: '70%', left: '10%' },
                        { bottom: '15%', right: '15%' },
                        { top: '40%', left: '25%' },
                        { top: '60%', right: '25%' },
                        { top: '30%', left: '70%' },
                        { bottom: '40%', left: '60%' },
                        { top: '15%', left: '50%' },
                        { bottom: '25%', left: '40%' },
                        { top: '50%', right: '40%' },
                        { top: '80%', right: '50%' },
                        { bottom: '60%', right: '30%' },
                        { top: '45%', left: '5%' },
                    ];

                    return (
                        <div
                            key={index}
                            className={styles.floatingSkill}
                            style={{
                                ...positions[index],
                                color: skill.color,
                                animationDelay: `${skill.delay}s`
                            }}
                        >
                            <Icon size={40} />
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default AnimatedBackground;
