import React, { useState } from 'react';
import { FaComments, FaTimes, FaEnvelope, FaPhone, FaWhatsapp, FaLinkedin, FaGithub } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [copiedText, setCopiedText] = useState('');

    const contactOptions = [
        {
            number: 1,
            label: 'Email Address',
            icon: FaEnvelope,
            value: 'mohamedmukshidh35@gmail.com',
            link: 'mailto:mohamedmukshidh35@gmail.com',
            color: 'text-red-400',
            bgColor: 'bg-red-500/20'
        },
        {
            number: 2,
            label: 'Mobile Number',
            icon: FaPhone,
            value: '+94 761617178',
            link: 'tel:+94761617178',
            color: 'text-green-400',
            bgColor: 'bg-green-500/20'
        },
        {
            number: 3,
            label: 'WhatsApp',
            icon: FaWhatsapp,
            value: 'Chat on WhatsApp',
            link: 'https://wa.me/94761617178',
            color: 'text-green-500',
            bgColor: 'bg-green-600/20'
        },
        {
            number: 4,
            label: 'LinkedIn',
            icon: FaLinkedin,
            value: 'View Profile',
            link: 'https://www.linkedin.com/in/m-f-m-mukshith',
            color: 'text-blue-400',
            bgColor: 'bg-blue-500/20'
        },
        {
            number: 5,
            label: 'GitHub',
            icon: FaGithub,
            value: 'View Repository',
            link: 'https://github.com/mohamedmuqsith',
            color: 'text-purple-400',
            bgColor: 'bg-purple-500/20'
        }
    ];

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text);
        setCopiedText(text);
        setTimeout(() => setCopiedText(''), 2000);
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.8 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.3,
                staggerChildren: 0.1,
                delayChildren: 0.1
            }
        },
        exit: {
            opacity: 0,
            y: 30,
            scale: 0.8,
            transition: { duration: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { type: 'spring', stiffness: 300, damping: 24 }
        }
    };

    return (
        <div className="fixed bottom-4 left-4 md:bottom-6 md:left-6 z-50">
            {/* Chat Menu Box */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute bottom-16 md:bottom-20 left-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl shadow-2xl border border-cyan-500/30 p-4 md:p-5 w-[calc(100vw-2rem)] md:w-96 max-w-md backdrop-blur-xl"
                    >
                        {/* Header */}
                        <motion.div
                            variants={itemVariants}
                            className="mb-4 pb-3 border-b border-cyan-500/30"
                        >
                            <h3 className="font-bold text-lg md:text-xl bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                                Quick Contact
                            </h3>
                            <p className="text-gray-400 text-xs md:text-sm">Choose an option below</p>
                        </motion.div>

                        {/* Contact Options */}
                        <div className="space-y-2 max-h-[60vh] md:max-h-96 overflow-y-auto pr-1 custom-scrollbar">
                            {contactOptions.map((option, index) => (
                                <motion.a
                                    key={option.number}
                                    variants={itemVariants}
                                    href={option.link}
                                    target={option.link.startsWith('http') ? '_blank' : '_self'}
                                    rel="noopener noreferrer"
                                    className={`flex items-center gap-2 md:gap-3 p-2.5 md:p-3 ${option.bgColor} backdrop-blur-sm hover:bg-gray-700/50 rounded-xl transition-all duration-300 group cursor-pointer border border-transparent hover:border-cyan-500/50`}
                                    onClick={(e) => {
                                        if (option.number <= 2) {
                                            e.preventDefault();
                                            handleCopy(option.value);
                                        }
                                    }}
                                    whileHover={{ scale: 1.02, x: 5 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    {/* Number Badge */}
                                    <motion.div
                                        className="bg-gradient-to-br from-cyan-500 to-blue-500 text-white font-bold w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center text-xs md:text-sm shrink-0 shadow-lg"
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        {option.number}
                                    </motion.div>

                                    {/* Icon */}
                                    <motion.div
                                        whileHover={{ scale: 1.2, rotate: 10 }}
                                        transition={{ type: 'spring', stiffness: 400 }}
                                    >
                                        <option.icon className={`${option.color} text-lg md:text-xl shrink-0`} />
                                    </motion.div>

                                    {/* Text */}
                                    <div className="flex-1 min-w-0">
                                        <p className="text-white font-semibold text-xs md:text-sm">{option.label}</p>
                                        <p className="text-gray-400 text-[10px] md:text-xs truncate">{option.value}</p>
                                    </div>

                                    {/* Copy indicator */}
                                    <AnimatePresence>
                                        {copiedText === option.value && (
                                            <motion.span
                                                initial={{ scale: 0, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                exit={{ scale: 0, opacity: 0 }}
                                                className="text-green-400 text-[10px] md:text-xs font-semibold"
                                            >
                                                ✓ Copied!
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </motion.a>
                            ))}
                        </div>

                        {/* Footer Note */}
                        <motion.div
                            variants={itemVariants}
                            className="mt-3 md:mt-4 pt-3 border-t border-cyan-500/30"
                        >
                            <p className="text-gray-500 text-[10px] md:text-xs text-center">
                                💡 Click Email/Phone to copy • Others open in new tab
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Chatbot Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className={`relative ${isOpen
                    ? 'bg-gradient-to-r from-red-500 to-pink-500'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-500'
                    } text-white p-3 md:p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center group overflow-hidden`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9, rotate: -5 }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5, type: 'spring' }}
            >
                {/* Ripple effect on click */}
                <motion.div
                    className="absolute inset-0 bg-white rounded-full"
                    initial={{ scale: 0, opacity: 0.5 }}
                    animate={isOpen ? { scale: 2, opacity: 0 } : { scale: 0, opacity: 0 }}
                    transition={{ duration: 0.6 }}
                />

                <motion.div
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    {isOpen ? <FaTimes size={24} className="md:w-7 md:h-7" /> : <FaComments size={24} className="md:w-7 md:h-7" />}
                </motion.div>

                {/* Tooltip */}
                {!isOpen && (
                    <span className="absolute left-full ml-2 md:ml-3 bg-gray-800 text-white px-2 md:px-3 py-1 md:py-2 rounded-md text-xs md:text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-xl border border-cyan-500/30">
                        Quick Contact
                    </span>
                )}

                {/* Notification Badge */}
                {!isOpen && (
                    <motion.span
                        className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-[10px] md:text-xs font-bold rounded-full w-5 h-5 md:w-6 md:h-6 flex items-center justify-center shadow-lg"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        5
                    </motion.span>
                )}

                {/* Pulse ring */}
                {!isOpen && (
                    <span className="absolute inset-0 rounded-full bg-cyan-400 animate-ping opacity-20"></span>
                )}
            </motion.button>

            {/* Custom scrollbar styles */}
            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(0, 0, 0, 0.2);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: linear-gradient(to bottom, #06b6d4, #3b82f6);
                    border-radius: 10px;
                }
            `}</style>
        </div>
    );
};

export default ChatBot;
