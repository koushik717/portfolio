import React from 'react';
import {
    FaReact, FaPython, FaJava, FaNodeJs, FaAws, FaDocker, FaGitAlt, FaLinux,
    FaHtml5, FaCss3Alt, FaJs, FaRust
} from 'react-icons/fa';
import {
    SiDjango, SiFastapi, SiExpress, SiKubernetes, SiRedis, SiMongodb,
    SiPostman, SiGithubactions, SiTailwindcss, SiCplusplus, SiTensorflow, SiOpenai
} from 'react-icons/si';
import { TbBrandNextjs } from 'react-icons/tb';

export const getIcon = (name) => {
    const lowerName = name.toLowerCase();

    if (lowerName.includes('react')) return <FaReact />;
    if (lowerName.includes('python')) return <FaPython />;
    if (lowerName.includes('java') && !lowerName.includes('script')) return <FaJava />;
    if (lowerName.includes('node')) return <FaNodeJs />;
    if (lowerName.includes('aws')) return <FaAws />;
    if (lowerName.includes('docker')) return <FaDocker />;
    if (lowerName.includes('git') && !lowerName.includes('hub')) return <FaGitAlt />;
    if (lowerName.includes('linux')) return <FaLinux />;
    if (lowerName.includes('html')) return <FaHtml5 />;
    if (lowerName.includes('css')) return <FaCss3Alt />;
    if (lowerName.includes('javascript') || lowerName.includes('js')) return <FaJs />;
    if (lowerName.includes('django')) return <SiDjango />;
    if (lowerName.includes('fastapi')) return <SiFastapi />;
    if (lowerName.includes('express')) return <SiExpress />;
    if (lowerName.includes('kubernetes')) return <SiKubernetes />;
    if (lowerName.includes('redis')) return <SiRedis />;
    if (lowerName.includes('mongo')) return <SiMongodb />;
    if (lowerName.includes('postman')) return <SiPostman />;
    if (lowerName.includes('github actions')) return <SiGithubactions />;
    if (lowerName.includes('tailwind')) return <SiTailwindcss />;
    if (lowerName.includes('c++') || lowerName.includes('c/c++')) return <SiCplusplus />;
    if (lowerName.includes('tensorflow')) return <SiTensorflow />;
    if (lowerName.includes('openai')) return <SiOpenai />;

    return null; // Default fallback if needed
};
