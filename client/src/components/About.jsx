import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const About = () => {
    const [aboutData, setAboutData] = useState({
        paragraph1: '',
        paragraph2: '',
        portfolioLink: ''
    });
    const [isAdmin, setIsAdmin] = useState(false);
    const [password, setPassword] = useState('');
    const [showAdminLogin, setShowAdminLogin] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        paragraph1: '',
        paragraph2: '',
        portfolioLink: ''
    });

    useEffect(() => {
        fetchAbout();
    }, []);

    const fetchAbout = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/about');
            setAboutData(response.data);
            setFormData(response.data);
        } catch (error) {
            console.error('Error fetching about:', error);
        }
    };

    const handleLogin = () => {
        if (password === 'Mu2005351') {
            setIsAdmin(true);
            setShowAdminLogin(false);
            setPassword('');
        } else {
            alert('Incorrect Password');
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const config = {
            headers: {
                'x-admin-password': 'Mu2005351'
            }
        };

        try {
            await axios.put('http://localhost:5000/api/about', formData, config);
            fetchAbout();
            setShowForm(false);
        } catch (error) {
            console.error('Error saving about:', error);
            alert('Error saving about');
        }
    };

    // Function to highlight technology names
    const highlightTechWords = (text) => {
        if (!text) return '';

        const techWords = [
            'MERN', 'MongoDB', 'Express.js', 'Express', 'React.js', 'React', 'Node.js', 'Node',
            'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind', 'Bootstrap',
            'Firebase', 'MySQL', 'PostgreSQL', 'SQL', 'NoSQL',
            'Git', 'GitHub', 'API', 'REST', 'RESTful',
            'Flutter', 'React Native', 'Python', 'Java',
            'Full Stack', 'Frontend', 'Backend', 'Full-Stack',
            'VS Code', 'Android Studio', 'IntelliJ',
            'Postman', 'SQLite', 'Database'
        ];

        let highlightedText = text;

        techWords.forEach(word => {
            const regex = new RegExp(`\\b(${word})\\b`, 'gi');
            highlightedText = highlightedText.replace(regex, '<strong class="font-bold text-cyan-400">$1</strong>');
        });

        return highlightedText;
    };

    return (
        <div
            name="about"
            className="w-full bg-gradient-to-b from-gray-800 to-black text-white md:min-h-screen"
        >
            <div className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full">
                <div className="pb-8 flex justify-between items-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-4xl font-bold inline border-b-4 border-gray-500">
                            About
                        </p>
                    </motion.div>
                    <div>
                        {!isAdmin ? (
                            <button
                                onClick={() => setShowAdminLogin(!showAdminLogin)}
                                className="text-gray-500 hover:text-white text-sm"
                            >
                                Admin
                            </button>
                        ) : (
                            <button
                                onClick={() => setShowForm(true)}
                                className="bg-green-600 px-4 py-2 rounded text-white"
                            >
                                Edit About
                            </button>
                        )}
                    </div>
                </div>

                {showAdminLogin && !isAdmin && (
                    <div className="mb-4 p-4 bg-gray-900 rounded border border-gray-700">
                        <input
                            type="password"
                            placeholder="Enter Admin Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="p-2 rounded text-black mr-2"
                        />
                        <button onClick={handleLogin} className="bg-blue-600 px-4 py-2 rounded">Login</button>
                    </div>
                )}

                {showForm && (
                    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50">
                        <div className="bg-gray-800 p-8 rounded-lg w-full max-w-2xl">
                            <h2 className="text-2xl font-bold mb-4">Edit About</h2>
                            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                                <textarea
                                    name="paragraph1"
                                    value={formData.paragraph1}
                                    onChange={handleInputChange}
                                    placeholder="Paragraph 1"
                                    className="p-2 rounded text-black h-32"
                                    required
                                />
                                <textarea
                                    name="paragraph2"
                                    value={formData.paragraph2}
                                    onChange={handleInputChange}
                                    placeholder="Paragraph 2"
                                    className="p-2 rounded text-black h-32"
                                    required
                                />
                                <input
                                    name="portfolioLink"
                                    value={formData.portfolioLink}
                                    onChange={handleInputChange}
                                    placeholder="Portfolio Link (Google Drive, etc.)"
                                    className="p-2 rounded text-black"
                                />

                                <div className="flex justify-end gap-2">
                                    <button type="button" onClick={() => setShowForm(false)} className="bg-gray-600 px-4 py-2 rounded">Cancel</button>
                                    <button type="submit" className="bg-blue-600 px-4 py-2 rounded">Save</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-lg mt-20 text-gray-300 leading-relaxed text-justify font-sans"
                    dangerouslySetInnerHTML={{ __html: highlightTechWords(aboutData.paragraph1) }}
                />

                <br />

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-lg text-gray-300 leading-relaxed text-justify font-sans"
                    dangerouslySetInnerHTML={{ __html: highlightTechWords(aboutData.paragraph2) }}
                />

                {aboutData.portfolioLink && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.6 }}
                        viewport={{ once: true }}
                        className="mt-8"
                    >
                        <a
                            href={aboutData.portfolioLink}
                            target="_blank"
                            rel="noreferrer"
                            className="bg-gradient-to-b from-cyan-500 to-blue-500 px-6 py-3 rounded-md hover:scale-105 duration-300 inline-block"
                        >
                            View Portfolio
                        </a>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default About;
