import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import {
    FaHtml5,
    FaCss3Alt,
    FaBootstrap,
    FaJs,
    FaReact,
    FaNodeJs,
    FaPython,
    FaJava,
    FaGitAlt,
    FaGithub
} from 'react-icons/fa';
import {
    SiTailwindcss,
    SiExpress,
    SiMongodb,
    SiFirebase,
    SiMysql,
    SiFlutter,
    SiSqlite,
    SiPostman,
    SiAndroidstudio,
    SiIntellijidea,
    SiPycharm
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

// Icon mapping
const iconMap = {
    FaHtml5, FaCss3Alt, FaBootstrap, FaJs, FaReact, FaNodeJs, FaPython, FaJava,
    SiTailwindcss, SiExpress, SiMongodb, SiFirebase, SiMysql, SiFlutter,
    SiSqlite, SiPostman, VscVscode, SiAndroidstudio, SiIntellijidea, SiPycharm,
    FaGitAlt, FaGithub
};

const Skills = () => {
    const [skills, setSkills] = useState([]);
    const [tools, setTools] = useState([]);
    const [isAdmin, setIsAdmin] = useState(false);
    const [password, setPassword] = useState('');
    const [showAdminLogin, setShowAdminLogin] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        icon: 'FaReact',
        color: '#61DAFB',
        category: 'skills',
        delay: 0
    });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchSkills();
    }, []);

    const fetchSkills = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/skills');
            const allSkills = response.data;
            setSkills(allSkills.filter(s => s.category === 'skills'));
            setTools(allSkills.filter(s => s.category === 'tools'));
        } catch (error) {
            console.error('Error fetching skills:', error);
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
            if (editingId) {
                await axios.put(`http://localhost:5000/api/skills/${editingId}`, formData, config);
            } else {
                await axios.post('http://localhost:5000/api/skills', formData, config);
            }
            fetchSkills();
            setShowForm(false);
            setEditingId(null);
            setFormData({
                name: '',
                icon: 'FaReact',
                color: '#61DAFB',
                category: 'skills',
                delay: 0
            });
        } catch (error) {
            console.error('Error saving skill:', error);
            alert('Error saving skill');
        }
    };

    const handleEdit = (skill) => {
        setFormData({
            name: skill.name,
            icon: skill.icon,
            color: skill.color,
            category: skill.category,
            delay: skill.delay
        });
        setEditingId(skill._id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this skill?')) {
            try {
                await axios.delete(`http://localhost:5000/api/skills/${id}`, {
                    headers: {
                        'x-admin-password': 'Mu2005351'
                    }
                });
                fetchSkills();
            } catch (error) {
                console.error('Error deleting skill:', error);
                alert('Error deleting skill');
            }
        }
    };

    const renderSkillCard = (skill, index) => {
        const Icon = iconMap[skill.icon] || FaReact;

        return (
            <motion.div
                key={skill._id || index}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                    delay: skill.delay,
                    duration: 0.5,
                    type: "spring",
                    stiffness: 200
                }}
                viewport={{ once: true }}
                whileHover={{
                    scale: 1.1,
                    rotate: [0, -5, 5, -5, 0],
                    transition: { duration: 0.5 }
                }}
                className="glass p-6 rounded-lg shadow-md hover:shadow-xl duration-300 group cursor-pointer relative overflow-hidden"
            >
                {/* Animated background glow on hover */}
                <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"
                    style={{ backgroundColor: skill.color }}
                />

                <Icon
                    className="mx-auto mb-4 relative z-10 group-hover:drop-shadow-lg transition-all duration-300"
                    size={64}
                    style={{ color: skill.color }}
                />

                <p className="relative z-10 font-semibold">{skill.name}</p>

                {/* Floating particles */}
                <motion.div
                    animate={{
                        y: [0, -10, 0],
                        opacity: [0.5, 1, 0.5]
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: skill.delay
                    }}
                    className="absolute top-2 right-2 w-2 h-2 rounded-full opacity-50"
                    style={{ backgroundColor: skill.color }}
                />

                {isAdmin && (
                    <div className="flex justify-between mt-4 border-t border-gray-700 pt-4 relative z-10">
                        <button onClick={() => handleEdit(skill)} className="text-yellow-500 hover:text-yellow-400 text-sm">Edit</button>
                        <button onClick={() => handleDelete(skill._id)} className="text-red-500 hover:text-red-400 text-sm">Delete</button>
                    </div>
                )}
            </motion.div>
        );
    };

    return (
        <div
            name="skills"
            className="w-full bg-gradient-to-b from-gray-800 to-black text-white md:min-h-screen py-20"
        >
            <div className="max-w-screen-lg mx-auto p-4 flex flex-col justify-center w-full h-full">
                <div className="pb-8 flex justify-between items-center">
                    <div>
                        <motion.p
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="text-4xl font-bold border-b-4 border-gray-500 p-2 inline"
                        >
                            Skills
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            viewport={{ once: true }}
                            className="py-6"
                        >
                            These are the technologies I've worked with
                        </motion.p>
                    </div>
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
                                onClick={() => {
                                    setShowForm(true);
                                    setEditingId(null);
                                    setFormData({
                                        name: '',
                                        icon: 'FaReact',
                                        color: '#61DAFB',
                                        category: 'skills',
                                        delay: 0
                                    });
                                }}
                                className="bg-green-600 px-4 py-2 rounded text-white"
                            >
                                Add Skill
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
                        <div className="bg-gray-800 p-8 rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
                            <h2 className="text-2xl font-bold mb-4">{editingId ? 'Edit Skill' : 'Add Skill'}</h2>
                            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                                <input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    placeholder="Name (e.g., React.js)"
                                    className="p-2 rounded text-black"
                                    required
                                />
                                <select
                                    name="icon"
                                    value={formData.icon}
                                    onChange={handleInputChange}
                                    className="p-2 rounded text-black"
                                    required
                                >
                                    <option value="FaHtml5">HTML5 (FaHtml5)</option>
                                    <option value="FaCss3Alt">CSS3 (FaCss3Alt)</option>
                                    <option value="FaBootstrap">Bootstrap (FaBootstrap)</option>
                                    <option value="FaJs">JavaScript (FaJs)</option>
                                    <option value="FaReact">React (FaReact)</option>
                                    <option value="FaNodeJs">Node.js (FaNodeJs)</option>
                                    <option value="FaPython">Python (FaPython)</option>
                                    <option value="FaJava">Java (FaJava)</option>
                                    <option value="SiTailwindcss">Tailwind (SiTailwindcss)</option>
                                    <option value="SiExpress">Express (SiExpress)</option>
                                    <option value="SiMongodb">MongoDB (SiMongodb)</option>
                                    <option value="SiFirebase">Firebase (SiFirebase)</option>
                                    <option value="SiMysql">MySQL (SiMysql)</option>
                                    <option value="SiFlutter">Flutter (SiFlutter)</option>
                                    <option value="SiSqlite">SQLite (SiSqlite)</option>
                                    <option value="SiPostman">Postman (SiPostman)</option>
                                    <option value="VscVscode">VS Code (VscVscode)</option>
                                    <option value="SiAndroidstudio">Android Studio (SiAndroidstudio)</option>
                                    <option value="SiIntellijidea">IntelliJ IDEA (SiIntellijidea)</option>
                                    <option value="SiPycharm">PyCharm (SiPycharm)</option>
                                    <option value="FaGitAlt">Git (FaGitAlt)</option>
                                    <option value="FaGithub">GitHub (FaGithub)</option>
                                </select>
                                <input
                                    name="color"
                                    type="color"
                                    value={formData.color}
                                    onChange={handleInputChange}
                                    className="p-2 rounded h-12"
                                    required
                                />
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleInputChange}
                                    className="p-2 rounded text-black"
                                    required
                                >
                                    <option value="skills">Skills</option>
                                    <option value="tools">Tools & Editors</option>
                                </select>
                                <input
                                    name="delay"
                                    type="number"
                                    step="0.1"
                                    value={formData.delay}
                                    onChange={handleInputChange}
                                    placeholder="Animation Delay (e.g., 0.5)"
                                    className="p-2 rounded text-black"
                                    required
                                />

                                <div className="flex justify-end gap-2">
                                    <button type="button" onClick={() => setShowForm(false)} className="bg-gray-600 px-4 py-2 rounded">Cancel</button>
                                    <button type="submit" className="bg-blue-600 px-4 py-2 rounded">Save</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-center py-8 px-12 sm:px-0">
                    {skills.map((skill, index) => renderSkillCard(skill, index))}
                </div>

                {/* Tools & Editors Section */}
                <div className="mt-16">
                    <motion.p
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold border-b-4 border-gray-500 p-2 inline"
                    >
                        Tools & Editors
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        viewport={{ once: true }}
                        className="py-6"
                    >
                        Development tools and IDEs I use daily
                    </motion.p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-center py-8 px-12 sm:px-0">
                    {tools.map((tool, index) => renderSkillCard(tool, index))}
                </div>
            </div>
        </div>
    );
};

export default Skills;
