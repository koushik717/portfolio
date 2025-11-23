export const content = {
    profile: {
        name: "Venkata Koushik Nakka",
        role: "Software Engineer",
        location: "Bloomington, IN",
        email: "vnakka@iu.edu",
        social: {
            github: "https://github.com/koushik717",
            linkedin: "https://linkedin.com/in/venkata-koushik-532b80217",
        },
        tagline: "Building scalable distributed systems & customer-focused solutions",
        bio: "I'm a Software Engineer passionate about distributed systems, cloud infrastructure, and full-stack development. With experience in building AI-enabled health platforms and high-throughput backend services, I thrive in solving complex problems and delivering impactful solutions.",
    },
    services: [
        {
            title: "Web Applications",
            description: "Get a fast, elegant, and future-proof cloud-native application built with proven cloud technologies.",
            icon: "💻"
        },
        {
            title: "Mobile Apps",
            description: "Cross-platform mobile solutions that deliver seamless user experiences on iOS and Android.",
            icon: "📱"
        },
        {
            title: "AI Integrations",
            description: "Leverage cutting-edge AI and machine learning to automate processes and gain insights.",
            icon: "🤖"
        },
        {
            title: "Cloud Infrastructure",
            description: "Scalable, secure, and cost-effective cloud architecture on AWS, GCP, or Azure.",
            icon: "☁️"
        }
    ],
    timeline: [
        {
            type: "work",
            company: "MyEdMaster Inc.",
            role: "Software Development Intern",
            period: "May 2025 - Present",
            location: "Leesburg, VA",
            description: [
                "Designed and deployed distributed backend services in Django REST Framework with Celery and Redis.",
                "Refactored frontend architecture using React 18, Redux Toolkit, and React Query, improving render time by 25%.",
                "Built FrailtyTester, an AI-enabled health assessment platform with TensorFlow.js integration.",
                "Implemented real-time messaging via Django Channels and Redis Pub/Sub (1K+ active sessions).",
                "Automated testing and deployment using Docker and GitHub Actions."
            ],
        },
        {
            type: "education",
            company: "Indiana University Bloomington",
            role: "Master of Science in Computer Science",
            period: "Aug 2024 - May 2026",
            location: "Bloomington, IN",
            description: [
                "Current GPA: 3.7/4.0",
                "Relevant Coursework: Distributed Systems, Advanced Algorithms, Cloud Computing, Machine Learning"
            ],
        },
        {
            type: "work",
            company: "Internshala Trainings",
            role: "Web Developer Intern",
            period: "Apr 2023 - Jul 2023",
            location: "Remote",
            description: [
                "Developed responsive frontend components with HTML, CSS, JavaScript, and REST API integration.",
                "Enhanced page performance by 20% through asynchronous rendering and bundle optimization."
            ],
        },
        {
            type: "education",
            company: "SRM Institute of Science and Technology",
            role: "Bachelor of Technology in Computer Science",
            period: "2020 - 2024",
            location: "Chennai, India",
            description: [
                "Focus: Software Engineering, Data Structures, Operating Systems, Database Management"
            ],
        },
    ],
    projects: [
        {
            title: "FrailtyTester",
            subtitle: "AI-Enabled Health Assessment Platform",
            period: "2025 - Present",
            tech: ["React", "Node.js", "TensorFlow.js", "Redux", "MongoDB"],
            description: "An end-to-end health assessment app with multi-assessment engine (PSS-10, SF-36) and real-time balance tracking using TensorFlow.js pose detection.",
            link: "#",
            image: "https://placehold.co/600x400/121212/3b82f6?text=FrailtyTester+UI",
            featured: true,
        },
        {
            title: "HermesPass",
            subtitle: "Event Booking Platform",
            period: "Jan 2025 - Apr 2025",
            tech: ["Node.js", "React", "MongoDB", "Stripe", "Redis", "Docker"],
            description: "Concurrent seat-booking system with atomic transactions, JWT authentication, and Stripe payments. Optimized for high concurrency.",
            link: "https://beamish-baklava-7a2363.netlify.app",
            image: "https://placehold.co/600x400/121212/8b5cf6?text=HermesPass+Event+UI",
            featured: false,
        },
        {
            title: "SkillMatch",
            subtitle: "AI Resume Matcher",
            period: "May 2025 - Jul 2025",
            tech: ["FastAPI", "React", "OpenAI", "Docker"],
            description: "REST APIs using FastAPI + OpenAI embeddings for semantic resume-job matching with ≈92% accuracy.",
            link: "#",
            image: "https://placehold.co/600x400/121212/10b981?text=SkillMatch+AI",
            featured: false,
        },
        {
            title: "URL Shortener",
            subtitle: "Microservice",
            period: "Oct 2024 - Nov 2024",
            tech: ["FastAPI", "Python", "Docker", "CI/CD"],
            description: "Fault-tolerant microservice handling 15K+ redirects/month with geo analytics and monitoring.",
            link: "#",
            image: "https://placehold.co/600x400/121212/f59e0b?text=Analytics+Dashboard",
            featured: false,
        },
    ],
    skills: [
        // From Resume - Languages
        { name: "Java", level: 85, years: 2, category: "Advanced" },
        { name: "Python", level: 95, years: 3, category: "Expert" },
        { name: "C/C++", level: 75, years: 2, category: "Proficient" },
        { name: "JavaScript", level: 95, years: 3, category: "Expert" },

        // From Resume - Frontend
        { name: "React", level: 95, years: 3, category: "Expert" },
        { name: "Redux", level: 88, years: 2, category: "Expert" },
        { name: "HTML5", level: 95, years: 3, category: "Expert" },
        { name: "CSS3", level: 95, years: 3, category: "Expert" },
        { name: "Tailwind", level: 90, years: 2, category: "Expert" },

        // From Resume - Backend
        { name: "Node.js", level: 92, years: 2.5, category: "Expert" },
        { name: "Django", level: 92, years: 2, category: "Expert" },
        { name: "FastAPI", level: 88, years: 2, category: "Expert" },
        { name: "Express", level: 85, years: 2, category: "Advanced" },

        // From Resume - Cloud
        { name: "AWS", level: 80, years: 1.5, category: "Advanced" },
        { name: "Docker", level: 88, years: 2, category: "Expert" },
        { name: "Kubernetes", level: 70, years: 1, category: "Proficient" },
        { name: "Redis", level: 85, years: 1.5, category: "Advanced" },

        // From Resume - Tools
        { name: "Git", level: 95, years: 3, category: "Expert" },
        { name: "Linux", level: 88, years: 2.5, category: "Expert" },
        { name: "Postman", level: 88, years: 2, category: "Expert" },
        { name: "GitHub Actions", level: 75, years: 1.5, category: "Proficient" },
    ],
};
