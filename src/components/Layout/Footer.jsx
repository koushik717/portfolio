import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { content } from '../../data/content';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.socials}>
                    <a href={content.profile.social.github} target="_blank" rel="noopener noreferrer">
                        <FaGithub />
                    </a>
                    <a href={content.profile.social.linkedin} target="_blank" rel="noopener noreferrer">
                        <FaLinkedin />
                    </a>
                </div>
                <p className={styles.copyright}>
                    © {new Date().getFullYear()} {content.profile.name}. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
