import React, { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (e, id) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            const offsetTop = element.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    };

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                <a href="#" className={styles.logo}>
                    <span className={styles.logoAccent}>VK</span>
                </a>

                <ul className={styles.navLinks}>
                    <li><a href="#about" onClick={(e) => scrollToSection(e, 'about')} className={styles.navLink}>About</a></li>
                    <li><a href="#experience" onClick={(e) => scrollToSection(e, 'experience')} className={styles.navLink}>Experience</a></li>
                    <li><a href="#projects" onClick={(e) => scrollToSection(e, 'projects')} className={styles.navLink}>Projects</a></li>
                    <li><a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className={styles.navLink}>Contact</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
