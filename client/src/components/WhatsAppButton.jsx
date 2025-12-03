import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';

const WhatsAppButton = () => {
    const phoneNumber = '94761617178'; // Country code + number without +
    const whatsappURL = `https://wa.me/${phoneNumber}`;

    return (
        <motion.a
            href={whatsappURL}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-3 md:p-4 rounded-full shadow-lg hover:scale-110 transition-all duration-300 flex items-center justify-center group"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
        >
            <FaWhatsapp size={28} className="md:w-8 md:h-8" />

            {/* Tooltip */}
            <span className="absolute right-full mr-2 md:mr-3 bg-gray-800 text-white px-2 md:px-3 py-1 md:py-2 rounded-md text-xs md:text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                Chat on WhatsApp
            </span>

            {/* Pulse animation */}
            <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75"></span>
        </motion.a>
    );
};

export default WhatsAppButton;
