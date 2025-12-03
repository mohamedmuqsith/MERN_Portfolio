import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import axios from 'axios';

const Hero = () => {
    const [profileImage, setProfileImage] = useState('/images/profile.jpg');
    const [internshipStatus, setInternshipStatus] = useState(null);

    useEffect(() => {
        const fetchProfileImage = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/admin/image');
                if (response.data.image) {
                    setProfileImage(response.data.image.startsWith('/uploads')
                        ? `http://localhost:5000${response.data.image}`
                        : response.data.image);
                }
            } catch (error) {
                console.error('Error fetching profile image:', error);
            }
        };

        const fetchInternshipStatus = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/internship-status');
                setInternshipStatus(response.data);
            } catch (error) {
                console.error('Error fetching internship status:', error);
            }
        };

        fetchProfileImage();
        fetchInternshipStatus();
    }, []);

    return (
        <div
            name="home"
            className="h-screen w-full bg-gradient-to-b from-black via-black to-gray-800 relative overflow-hidden"
        >
            {/* Animated background particles */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        rotate: [0, -90, 0],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
                />
            </div>

            <div className="max-w-screen-lg mx-auto flex flex-col items-center justify-center h-full px-4 md:flex-row relative z-10">
                <div className="flex flex-col justify-center h-full md:w-1/2">
                    <motion.h2
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl sm:text-7xl font-bold text-white"
                    >
                        I'm a{' '}
                        <motion.span
                            className="inline-block"
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                            }}
                            transition={{
                                delay: 0.5,
                                duration: 0.5,
                                type: "spring",
                                stiffness: 200
                            }}
                        >
                            <motion.span
                                animate={{
                                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                                }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "linear"
                                }}
                                style={{
                                    backgroundImage: "linear-gradient(90deg, #06b6d4, #3b82f6, #8b5cf6, #06b6d4)",
                                    backgroundSize: "200% 100%",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text"
                                }}
                            >
                                MERN Stack Developer
                            </motion.span>
                            <motion.span
                                animate={{
                                    opacity: [1, 0, 1],
                                }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="text-cyan-500 ml-1"
                            >
                                |
                            </motion.span>
                        </motion.span>
                    </motion.h2>

                    {/* Internship Status Badge */}
                    {internshipStatus && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="flex items-center gap-3 mt-4"
                        >
                            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/50 text-cyan-400">
                                <span className="w-2 h-2 bg-cyan-500 rounded-full mr-2 animate-pulse"></span>
                                {internshipStatus.status} • {internshipStatus.title}
                            </span>
                            {internshipStatus.duration && (
                                <span className="text-gray-500 text-sm">({internshipStatus.duration})</span>
                            )}
                        </motion.div>
                    )}

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-gray-400 py-4 max-w-md"
                    >
                        I have a passion for building high-performance web applications.
                        {internshipStatus && (
                            <>
                                {' '}Currently doing an <span className="text-cyan-400 font-semibold">{internshipStatus.status.toLowerCase()} in {internshipStatus.title}</span>,
                                where I work on cutting-edge projects using MongoDB, Express.js, React, and Node.js.
                            </>
                        )}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="flex gap-4 flex-wrap"
                    >
                        <a
                            href="#projects"
                            className="group text-white w-fit px-6 py-3 my-2 flex items-center rounded-md bg-gradient-to-r from-cyan-500 to-blue-500 cursor-pointer hover:scale-105 duration-200 hover:shadow-lg hover:shadow-cyan-500/50"
                        >
                            Portfolio
                            <span className="group-hover:rotate-90 duration-300">
                                <FaArrowRight size={25} className="ml-1" />
                            </span>
                        </a>
                        <a
                            href="https://drive.google.com/file/d/18tw0AAKza4gkhu1tRoRPg-DdRvrOQac7/view?usp=sharing"
                            target="_blank"
                            rel="noreferrer"
                            className="group text-white w-fit px-6 py-3 my-2 flex items-center rounded-md border-2 border-cyan-500 cursor-pointer hover:scale-105 duration-200 hover:bg-cyan-500/10"
                        >
                            Resume
                        </a>
                        {internshipStatus && internshipStatus.pdfLink && (
                            <a
                                href={internshipStatus.pdfLink}
                                target="_blank"
                                rel="noreferrer"
                                className="group text-white w-fit px-6 py-3 my-2 flex items-center rounded-md border-2 border-purple-500 cursor-pointer hover:scale-105 duration-200 hover:bg-purple-500/10"
                            >
                                View Letter
                            </a>
                        )}
                    </motion.div>
                </div>

                {/* Profile Image Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
                    className="md:w-1/2 flex justify-center items-center mt-8 md:mt-0"
                >
                    <div className="relative group">
                        {/* Animated glow ring */}
                        <motion.div
                            animate={{
                                rotate: 360,
                            }}
                            transition={{
                                duration: 8,
                                repeat: Infinity,
                                ease: "linear"
                            }}
                            className="absolute -inset-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-500"
                        />

                        {/* Profile Image */}
                        <div className="relative">
                            <motion.img
                                whileHover={{ scale: 1.05 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                src={profileImage}
                                alt="Profile"
                                className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover border-4 border-gray-800 shadow-2xl relative z-10"
                            />

                            {/* Floating animation dots */}
                            <motion.div
                                animate={{
                                    y: [0, -20, 0],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="absolute -top-4 -right-4 w-8 h-8 bg-cyan-500 rounded-full blur-sm"
                            />
                            <motion.div
                                animate={{
                                    y: [0, 20, 0],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: 0.5
                                }}
                                className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-500 rounded-full blur-sm"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;
