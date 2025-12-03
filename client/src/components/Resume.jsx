import React from 'react';
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaDownload } from 'react-icons/fa';

const Resume = () => {
    return (
        <div className="min-h-screen w-full bg-gradient-to-b from-black to-gray-800 text-white pt-24 pb-10 px-4">
            <div className="max-w-4xl mx-auto bg-gray-900/50 p-8 rounded-lg shadow-xl backdrop-blur-sm border border-gray-700">

                {/* Header */}
                <div className="text-center mb-10 border-b border-gray-700 pb-8">
                    <h1 className="text-5xl md:text-6xl font-bold font-signature gradient-text mb-6">MOHAMED MUQSHITH</h1>
                    <h2 className="text-xl md:text-2xl text-gray-300 font-semibold mb-6">MERN Stack Developer | Full Stack Web Developer</h2>

                    <div className="flex flex-wrap justify-center gap-6 text-sm md:text-base text-gray-400">
                        <a href="mailto:mohamedmukshidh35@gmail.com" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
                            <FaEnvelope size={20} /> <span className="hidden md:inline">mohamedmukshidh35@gmail.com</span>
                        </a>
                        <a href="tel:+94761617178" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
                            <FaPhone size={20} /> <span className="hidden md:inline">+94 761617178</span>
                        </a>
                        <a href="https://www.linkedin.com/in/m-f-m-mukshith" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
                            <FaLinkedin size={24} /> <span className="hidden md:inline">LinkedIn</span>
                        </a>
                        <a href="https://github.com/mohamedmuqsith" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
                            <FaGithub size={24} /> <span className="hidden md:inline">GitHub</span>
                        </a>
                    </div>

                    <div className="mt-8">
                        <a
                            href="https://drive.google.com/file/d/18tw0AAKza4gkhu1tRoRPg-DdRvrOQac7/view?usp=sharing"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-md font-bold hover:scale-105 duration-200 shadow-lg shadow-cyan-500/50"
                        >
                            <FaDownload /> Download Resume
                        </a>
                    </div>
                </div>

                {/* About Me */}
                <div className="mb-8">
                    <h3 className="text-2xl font-bold text-cyan-400 mb-4 border-l-4 border-cyan-500 pl-3">ABOUT ME</h3>
                    <p className="text-gray-300 leading-relaxed text-justify">
                        Hello! I'm Mohamed Muqshith, a dedicated and passionate MERN Stack Developer with a strong foundation in full-stack web development. With a Higher National Diploma in Software Engineering from ESOFT Metro Campus and specialized training in MERN Stack development from Error Makes Clever, I've cultivated a deep understanding of modern web technologies. My journey in software development has been driven by a genuine enthusiasm for creating innovative, user-friendly applications that solve real-world problems. I thrive in collaborative environments and am constantly seeking opportunities to expand my technical expertise while delivering high-quality, scalable solutions.
                    </p>
                </div>

                {/* Professional Summary */}
                <div className="mb-8">
                    <h3 className="text-2xl font-bold text-cyan-400 mb-4 border-l-4 border-cyan-500 pl-3">PROFESSIONAL SUMMARY</h3>
                    <p className="text-gray-300 leading-relaxed text-justify">
                        Passionate MERN Stack Developer with hands-on experience building scalable web applications using MongoDB, Express.js, React.js, and Node.js. Currently interning at Error Makes Clever. Skilled in Tailwind CSS, Firebase, Git/GitHub, and RESTful API development.
                    </p>
                </div>

                {/* Technical Skills */}
                <div className="mb-8">
                    <h3 className="text-2xl font-bold text-cyan-400 mb-4 border-l-4 border-cyan-500 pl-3">TECHNICAL SKILLS</h3>
                    <div className="grid md:grid-cols-2 gap-4 text-gray-300">
                        <div>
                            <span className="font-bold text-white">MERN Stack:</span> MongoDB, Express.js, React.js, Node.js
                        </div>
                        <div>
                            <span className="font-bold text-white">Frontend:</span> HTML5, CSS3, JavaScript (ES6+), TypeScript, Tailwind CSS, Bootstrap
                        </div>
                        <div>
                            <span className="font-bold text-white">Backend:</span> Node.js, Express.js, MongoDB, MySQL, Firebase
                        </div>
                        <div>
                            <span className="font-bold text-white">Additional:</span> Flutter, React Native basics, Git, GitHub, Python, Java
                        </div>
                    </div>
                </div>

                {/* Professional Experience */}
                <div className="mb-8">
                    <h3 className="text-2xl font-bold text-cyan-400 mb-4 border-l-4 border-cyan-500 pl-3">PROFESSIONAL EXPERIENCE</h3>
                    <div className="mb-4">
                        <div className="flex justify-between items-start flex-wrap mb-2">
                            <h4 className="text-xl font-bold text-white">MERN Stack Development Intern</h4>
                            <span className="text-cyan-400 font-semibold">Error Makes Clever (Current)</span>
                        </div>
                        <ul className="list-disc list-inside text-gray-300 space-y-1 ml-2">
                            <li>Developing full-stack web apps using MERN stack</li>
                            <li>Building RESTful APIs and authentication</li>
                            <li>Creating responsive interfaces with React.js and Tailwind CSS</li>
                            <li>Implementing real-time features and MongoDB integration</li>
                            <li>Using Git/GitHub for collaboration</li>
                        </ul>
                    </div>
                </div>

                {/* Featured Projects */}
                <div className="mb-8">
                    <h3 className="text-2xl font-bold text-cyan-400 mb-4 border-l-4 border-cyan-500 pl-3">FEATURED PROJECTS</h3>
                    <ul className="space-y-3 text-gray-300">
                        <li>
                            <span className="font-bold text-white">Portfolio Website – MERN Stack</span> (React, Tailwind, Node, MongoDB, Admin Panel)
                        </li>
                        <li>
                            <span className="font-bold text-white">Udemy Clone</span> – Responsive frontend development
                        </li>
                        <li>
                            <span className="font-bold text-white">E-commerce Plant Store</span> – Full stack with Firebase login
                        </li>
                        <li>
                            <span className="font-bold text-white">EduMaster Mobile App</span> – Flutter, SQLite, Provider
                        </li>
                    </ul>
                </div>

                {/* Education */}
                <div className="mb-8">
                    <h3 className="text-2xl font-bold text-cyan-400 mb-4 border-l-4 border-cyan-500 pl-3">EDUCATION</h3>
                    <div className="space-y-4">
                        <div>
                            <h4 className="text-lg font-bold text-white">Higher National Diploma (HND) in Software Engineering</h4>
                            <p className="text-gray-400">ESOFT Metro Campus (2023–2024)</p>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-white">MERN Stack Web Development Course</h4>
                            <p className="text-gray-400">Error Makes Clever (2024)</p>
                        </div>
                    </div>
                </div>

                {/* Certifications */}
                <div className="mb-8">
                    <h3 className="text-2xl font-bold text-cyan-400 mb-4 border-l-4 border-cyan-500 pl-3">CERTIFICATIONS</h3>
                    <ul className="list-disc list-inside text-gray-300 space-y-1">
                        <li>MERN Stack Development – Error Makes Clever (2024)</li>
                        <li>HND in Software Engineering – ESOFT Metro Campus (2024)</li>
                        <li>Full Stack Web Development – Online (2024)</li>
                    </ul>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Key Strengths */}
                    <div>
                        <h3 className="text-2xl font-bold text-cyan-400 mb-4 border-l-4 border-cyan-500 pl-3">KEY STRENGTHS</h3>
                        <ul className="list-disc list-inside text-gray-300 space-y-1">
                            <li>Problem Solving</li>
                            <li>Clean Code</li>
                            <li>Fast Learner</li>
                            <li>Team Player</li>
                            <li>Time Management</li>
                            <li>Attention to Detail</li>
                        </ul>
                    </div>

                    {/* Languages */}
                    <div>
                        <h3 className="text-2xl font-bold text-cyan-400 mb-4 border-l-4 border-cyan-500 pl-3">LANGUAGES</h3>
                        <ul className="list-disc list-inside text-gray-300 space-y-1">
                            <li>English (Fluent)</li>
                            <li>Tamil (Native)</li>
                            <li>Sinhala (Basic)</li>
                        </ul>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Resume;
