import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
    return (
        <div className="bg-black text-white py-8">
            <div className="max-w-screen-lg mx-auto px-4 flex flex-col items-center justify-center">
                <div className="flex gap-4 mb-4">
                    <a href="https://github.com/mohamedmuqsith" target="_blank" rel="noreferrer" className="text-2xl hover:text-accent transition-colors"><FaGithub /></a>
                    <a href="https://www.linkedin.com/in/m-f-m-mukshith" target="_blank" rel="noreferrer" className="text-2xl hover:text-accent transition-colors"><FaLinkedin /></a>
                </div>
                <p className="text-sm text-gray-400">© 2025 M.F.M Mukshith. All rights reserved.</p>
                <p className="text-sm text-gray-500 mt-2">mohamedmukshidh35@gmail.com | 0761617178</p>
            </div>
        </div>
    );
};

export default Footer;
