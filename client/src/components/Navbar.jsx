import React, { useState } from 'react';
import { FaBars, FaTimes, FaGithub, FaLinkedin, FaFileAlt, FaPalette } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const { theme, changeTheme } = useTheme();

    const toggleTheme = () => {
        let newTheme;
        if (theme === 'cyan') newTheme = 'purple';
        else if (theme === 'purple') newTheme = 'gold';
        else newTheme = 'cyan';
        changeTheme(newTheme);
    };

    const links = [
        { id: 1, link: 'home', path: '/' },
        { id: 2, link: 'about', path: '/#about' },
        { id: 3, link: 'projects', path: '/#projects' },
        { id: 4, link: 'contact', path: '/#contact' },
    ];

    const isHomePage = location.pathname === '/';

    const handleNavClick = (link) => {
        setIsOpen(false);
        if (isHomePage && link !== 'resume') {
            const element = document.getElementById(link);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    // Animation variants
    const menuVariants = {
        hidden: {
            opacity: 0,
            x: '100%',
        },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.4,
                ease: 'easeOut',
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
        exit: {
            opacity: 0,
            x: '100%',
            transition: {
                duration: 0.3,
                ease: 'easeIn',
            },
        },
    };

    const itemVariants = {
        hidden: {
            opacity: 0,
            x: 50,
        },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                type: 'spring',
                stiffness: 100,
                damping: 12,
            },
        },
    };

    const iconVariants = {
        hidden: { opacity: 0, scale: 0 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                type: 'spring',
                stiffness: 200,
                damping: 10,
            },
        },
    };

    return (
        <nav className="fixed w-full h-20 z-50 glass px-4 text-white bg-black/90 backdrop-blur-sm">
            <div className="flex justify-between items-center h-full max-w-screen-xl mx-auto">
                <Link to="/" className="text-3xl font-bold font-signature ml-2 cursor-pointer gradient-text">
                    Mukshith
                </Link>

                <ul className="hidden md:flex items-center">
                    {links.map(({ id, link }) => (
                        <li
                            key={id}
                            className="px-4 cursor-pointer capitalize font-medium text-gray-400 hover:scale-105 hover:text-accent duration-200"
                        >
                            {isHomePage ? (
                                <a href={`#${link}`} onClick={() => handleNavClick(link)}>{link}</a>
                            ) : (
                                <Link to={`/#${link}`}>{link}</Link>
                            )}
                        </li>
                    ))}
                </ul>

                <div className="hidden md:flex gap-4 items-center">
                    <a href="https://github.com/mohamedmuqsith" target="_blank" rel="noreferrer" className="text-2xl hover:text-accent transition-colors"><FaGithub /></a>
                    <a href="https://www.linkedin.com/in/m-f-m-mukshith" target="_blank" rel="noreferrer" className="text-2xl hover:text-accent transition-colors"><FaLinkedin /></a>
                    <Link to="/resume" className="text-2xl hover:text-accent transition-colors" title="Resume"><FaFileAlt /></Link>
                    <button
                        onClick={toggleTheme}
                        className="text-2xl hover:text-accent transition-all duration-300 hover:rotate-12"
                        title="Change Theme"
                    >
                        <FaPalette />
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <motion.div
                    onClick={() => setIsOpen(!isOpen)}
                    className="cursor-pointer pr-4 z-10 text-gray-400 md:hidden"
                    whileTap={{ scale: 0.9 }}
                >
                    <motion.div
                        animate={{ rotate: isOpen ? 90 : 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {isOpen ? <FaTimes size={30} /> : <FaBars size={30} />}
                    </motion.div>
                </motion.div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.ul
                            variants={menuVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="flex flex-col justify-center items-center absolute top-0 left-0 w-full h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-gray-300"
                        >
                            {/* Menu Items */}
                            {links.map(({ id, link }) => (
                                <motion.li
                                    key={id}
                                    variants={itemVariants}
                                    className="px-4 cursor-pointer capitalize py-6 text-4xl hover:text-cyan-400 transition-colors duration-300"
                                    whileHover={{ scale: 1.1, x: 10 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    {isHomePage ? (
                                        <a onClick={() => handleNavClick(link)} href={`#${link}`}>
                                            {link}
                                        </a>
                                    ) : (
                                        <Link onClick={() => setIsOpen(false)} to={`/#${link}`}>
                                            {link}
                                        </Link>
                                    )}
                                </motion.li>
                            ))}

                            {/* Resume Link */}
                            <motion.li
                                variants={itemVariants}
                                className="px-4 cursor-pointer py-6 hover:text-cyan-400 transition-colors duration-300"
                                whileHover={{ scale: 1.1, x: 10 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Link onClick={() => setIsOpen(false)} to="/resume" className="flex items-center gap-3 text-4xl">
                                    <FaFileAlt /> Resume
                                </Link>
                            </motion.li>

                            {/* Social Icons */}
                            <motion.li
                                variants={itemVariants}
                                className="px-4 py-6 flex gap-6 text-4xl"
                            >
                                <motion.a
                                    variants={iconVariants}
                                    href="https://github.com/mohamedmuqsith"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:text-cyan-400 transition-colors"
                                    whileHover={{ scale: 1.2, rotate: 360 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <FaGithub />
                                </motion.a>
                                <motion.a
                                    variants={iconVariants}
                                    href="https://www.linkedin.com/in/m-f-m-mukshith"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:text-cyan-400 transition-colors"
                                    whileHover={{ scale: 1.2, rotate: 360 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <FaLinkedin />
                                </motion.a>
                                <motion.button
                                    variants={iconVariants}
                                    onClick={toggleTheme}
                                    className="hover:text-cyan-400 transition-colors"
                                    whileHover={{ scale: 1.2, rotate: 12 }}
                                    whileTap={{ scale: 0.9 }}
                                    title="Change Theme"
                                >
                                    <FaPalette />
                                </motion.button>
                            </motion.li>
                        </motion.ul>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
};

export default Navbar;
