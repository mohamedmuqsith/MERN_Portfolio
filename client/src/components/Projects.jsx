import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FaCog } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [isAdmin, setIsAdmin] = useState(false);
    const [password, setPassword] = useState('');
    const [showAdminLogin, setShowAdminLogin] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [showSettings, setShowSettings] = useState(false); // New state for settings modal
    const [oldPassword, setOldPassword] = useState(''); // Old password for verification
    const [newPassword, setNewPassword] = useState(''); // New state for password change
    const [profileImage, setProfileImage] = useState(null); // New state for profile image upload
    const [profileImagePreview, setProfileImagePreview] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        techStack: '',
        repoLink: '',
        liveLink: '',
        imageUrl: ''
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [editingId, setEditingId] = useState(null);

    // Admin password state (stored in memory after login)
    const [adminPassword, setAdminPassword] = useState('');

    // Theme state
    const { theme: currentTheme, changeTheme } = useTheme();

    // Internship status state
    const [internshipData, setInternshipData] = useState({
        status: 'Internship',
        title: 'MERN Stack Development',
        pdfLink: '',
        oneDriveLink: '',
        duration: '6 months'
    });

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/projects');
            setProjects(response.data);
        } catch (error) {
            console.error('Error fetching projects:', error);
        }
    };

    const handleLogin = async () => {
        try {
            const response = await axios.post('http://localhost:5000/api/admin/login', { password });
            if (response.data.success) {
                setIsAdmin(true);
                setAdminPassword(password); // Store password for authenticated requests
                setShowAdminLogin(false);
                setPassword('');
            }
        } catch (error) {
            alert('Incorrect Password');
        }
    };

    const handleChangePassword = async () => {
        if (!oldPassword || !newPassword) {
            alert('Please fill in both old and new password');
            return;
        }
        try {
            const response = await axios.put('http://localhost:5000/api/admin/password', {
                oldPassword,
                newPassword
            });
            if (response.data.success) {
                alert('Password updated successfully');
                setAdminPassword(newPassword); // Update stored password
                setOldPassword('');
                setNewPassword('');
            }
        } catch (error) {
            console.error('Error updating password:', error);
            alert(error.response?.data?.message || 'Failed to update password');
        }
    };

    const handleThemeChange = async (themeName) => {
        try {
            await axios.put('http://localhost:5000/api/admin/theme', { theme: themeName }, {
                headers: { 'x-admin-password': adminPassword }
            });
            changeTheme(themeName);
        } catch (error) {
            console.error('Error updating theme:', error);
            alert('Failed to update theme');
        }
    };

    // Fetch current internship status
    const fetchInternshipStatus = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/internship-status');
            setInternshipData(response.data);
        } catch (error) {
            console.error('Error fetching internship status:', error);
        }
    };

    // Update internship status
    const handleUpdateInternshipStatus = async () => {
        try {
            await axios.put('http://localhost:5000/api/internship-status', internshipData, {
                headers: { 'x-admin-password': adminPassword }
            });
            alert('Internship status updated successfully!');
            window.location.reload();
        } catch (error) {
            console.error('Error updating internship status:', error);
            alert('Error updating internship status');
        }
    };

    const handleProfileImageChange = (e) => {
        const file = e.target.files[0];
        setProfileImage(file);
        if (file) {
            setProfileImagePreview(URL.createObjectURL(file));
        }
    };

    const handleUploadProfileImage = async () => {
        if (!profileImage) return;
        const formData = new FormData();
        formData.append('image', profileImage);

        try {
            await axios.put('http://localhost:5000/api/admin/image', formData, {
                headers: {
                    'x-admin-password': adminPassword,
                    'Content-Type': 'multipart/form-data'
                }
            });
            alert('Profile image updated successfully');
            setProfileImage(null);
            setProfileImagePreview('');
            // Optionally trigger a refresh in Hero component if possible, or page reload
            window.location.reload();
        } catch (error) {
            console.error('Error updating profile image:', error);
            alert('Failed to update profile image');
        }
    };

    const handleInputChange = (e) => {
        if (e.target.name === 'imageFile') {
            const file = e.target.files[0];
            setImageFile(file);
            if (file) {
                setImagePreview(URL.createObjectURL(file));
            }
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formDataToSend = new FormData();
        formDataToSend.append('title', formData.title);
        formDataToSend.append('description', formData.description);
        formDataToSend.append('techStack', JSON.stringify(formData.techStack.split(',').map(item => item.trim())));
        formDataToSend.append('repoLink', formData.repoLink);
        formDataToSend.append('liveLink', formData.liveLink);

        if (imageFile) {
            formDataToSend.append('image', imageFile);
        } else if (formData.imageUrl) {
            formDataToSend.append('imageUrl', formData.imageUrl);
        }

        const config = {
            headers: {
                'x-admin-password': adminPassword, // Use stored dynamic password
                'Content-Type': 'multipart/form-data'
            }
        };

        try {
            if (editingId) {
                await axios.put(`http://localhost:5000/api/projects/${editingId}`, formDataToSend, config);
            } else {
                await axios.post('http://localhost:5000/api/projects', formDataToSend, config);
            }
            fetchProjects();
            setShowForm(false);
            setEditingId(null);
            setImageFile(null);
            setImagePreview('');
            setFormData({
                title: '',
                description: '',
                techStack: '',
                repoLink: '',
                liveLink: '',
                imageUrl: ''
            });
        } catch (error) {
            console.error('Error saving project:', error);
            alert('Error saving project');
        }
    };

    const handleEdit = (project) => {
        setFormData({
            title: project.title,
            description: project.description,
            techStack: project.techStack.join(', '),
            repoLink: project.repoLink || '',
            liveLink: project.liveLink || '',
            imageUrl: project.image && !project.image.startsWith('/uploads') ? project.image : ''
        });
        setImageFile(null);
        setImagePreview(project.image || '');
        setEditingId(project._id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            try {
                await axios.delete(`http://localhost:5000/api/projects/${id}`, {
                    headers: {
                        'x-admin-password': adminPassword // Use stored dynamic password
                    }
                });
                fetchProjects();
            } catch (error) {
                console.error('Error deleting project:', error);
                alert('Error deleting project');
            }
        }
    };

    return (
        <div
            name="projects"
            className="w-full bg-gradient-to-b from-black to-gray-800 w-full text-white md:min-h-screen"
        >
            <div className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center w-full h-full">
                <div className="pb-8 flex justify-between items-center">
                    <div>
                        <p className="text-4xl font-bold inline border-b-4 border-gray-500">
                            Projects
                        </p>
                        <p className="py-6">Check out some of my work right here</p>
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
                            <div className="flex gap-4">
                                <button
                                    onClick={() => {
                                        setShowSettings(true);
                                        fetchInternshipStatus();
                                    }}
                                    className="text-gray-400 hover:text-white transition-colors"
                                    title="Settings"
                                >
                                    <FaCog size={24} />
                                </button>
                                <button
                                    onClick={() => {
                                        setShowForm(true);
                                        setEditingId(null);
                                        setImageFile(null);
                                        setImagePreview('');
                                        setFormData({
                                            title: '',
                                            description: '',
                                            techStack: '',
                                            repoLink: '',
                                            liveLink: '',
                                            imageUrl: ''
                                        });
                                    }}
                                    className="bg-green-600 px-4 py-2 rounded text-white"
                                >
                                    Add Project
                                </button>
                            </div>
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

                {/* Settings Modal */}
                {showSettings && (
                    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4">
                        <div className="bg-gray-800 p-6 md:p-8 rounded-lg w-full max-w-md relative max-h-[90vh] overflow-y-auto">
                            <button
                                onClick={() => setShowSettings(false)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-white"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            <h2 className="text-2xl font-bold mb-6">Admin Settings</h2>

                            {/* Change Password Section */}
                            <div className="mb-8">
                                <h3 className="text-lg font-semibold mb-3 text-cyan-400">Change Password</h3>
                                <div className="flex flex-col gap-3">
                                    <input
                                        type="password"
                                        placeholder="Current Password"
                                        value={oldPassword}
                                        onChange={(e) => setOldPassword(e.target.value)}
                                        className="p-2 rounded text-black w-full"
                                    />
                                    <input
                                        type="password"
                                        placeholder="New Password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="p-2 rounded text-black w-full"
                                    />
                                    <button
                                        onClick={handleChangePassword}
                                        className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition-colors w-full"
                                    >
                                        Update Password
                                    </button>
                                </div>
                            </div>

                            {/* Theme Selector Section */}
                            <div className="mb-8 border-t border-gray-700 pt-6">
                                <h3 className="text-lg font-semibold mb-3 text-cyan-400">Website Theme</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        onClick={() => handleThemeChange('cyan')}
                                        className={`p-4 rounded-lg border-2 transition-all ${currentTheme === 'cyan'
                                            ? 'border-cyan-500 bg-cyan-500/20'
                                            : 'border-gray-700 hover:border-cyan-500/50'
                                            }`}
                                    >
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="flex gap-2">
                                                <div className="w-6 h-6 rounded-full bg-cyan-500"></div>
                                                <div className="w-6 h-6 rounded-full bg-blue-500"></div>
                                            </div>
                                            <span className="text-sm font-medium">Cyan Theme</span>
                                        </div>
                                    </button>
                                    <button
                                        onClick={() => handleThemeChange('purple')}
                                        className={`p-4 rounded-lg border-2 transition-all ${currentTheme === 'purple'
                                            ? 'border-purple-500 bg-purple-500/20'
                                            : 'border-gray-700 hover:border-purple-500/50'
                                            }`}
                                    >
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="flex gap-2">
                                                <div className="w-6 h-6 rounded-full bg-purple-500"></div>
                                                <div className="w-6 h-6 rounded-full bg-fuchsia-500"></div>
                                            </div>
                                            <span className="text-sm font-medium">Purple Theme</span>
                                        </div>
                                    </button>
                                    <button
                                        onClick={() => handleThemeChange('gold')}
                                        className={`p-4 rounded-lg border-2 transition-all ${currentTheme === 'gold'
                                            ? 'border-amber-500 bg-amber-500/20'
                                            : 'border-gray-700 hover:border-amber-500/50'
                                            }`}
                                    >
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="flex gap-2">
                                                <div className="w-6 h-6 rounded-full bg-amber-400"></div>
                                                <div className="w-6 h-6 rounded-full bg-yellow-600"></div>
                                            </div>
                                            <span className="text-sm font-medium">Gold Theme</span>
                                        </div>
                                    </button>
                                </div>
                            </div>

                            {/* Internship Status Section */}
                            <div className="mb-8 border-t border-gray-700 pt-6">
                                <h3 className="text-lg font-semibold mb-3 text-cyan-400">Internship/Work Status</h3>
                                <div className="flex flex-col gap-3">
                                    <select
                                        value={internshipData.status}
                                        onChange={(e) => setInternshipData({ ...internshipData, status: e.target.value })}
                                        className="p-2 rounded text-black w-full"
                                    >
                                        <option value="Internship">Internship</option>
                                        <option value="Mentorship">Mentorship</option>
                                        <option value="Working">Working</option>
                                        <option value="Available">Available</option>
                                    </select>
                                    <input
                                        type="text"
                                        placeholder="Title (e.g., MERN Stack Development)"
                                        value={internshipData.title}
                                        onChange={(e) => setInternshipData({ ...internshipData, title: e.target.value })}
                                        className="p-2 rounded text-black w-full"
                                    />
                                    <input
                                        type="text"
                                        placeholder="PDF Link (Google Drive/OneDrive link)"
                                        value={internshipData.pdfLink}
                                        onChange={(e) => setInternshipData({ ...internshipData, pdfLink: e.target.value })}
                                        className="p-2 rounded text-black w-full"
                                    />
                                    <input
                                        type="text"
                                        placeholder="OneDrive Link (optional)"
                                        value={internshipData.oneDriveLink}
                                        onChange={(e) => setInternshipData({ ...internshipData, oneDriveLink: e.target.value })}
                                        className="p-2 rounded text-black w-full"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Duration (e.g., 1 month, 3 months)"
                                        value={internshipData.duration}
                                        onChange={(e) => setInternshipData({ ...internshipData, duration: e.target.value })}
                                        className="p-2 rounded text-black w-full"
                                    />
                                    <button
                                        onClick={handleUpdateInternshipStatus}
                                        className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded transition-colors w-full"
                                    >
                                        Update Status
                                    </button>
                                </div>
                            </div>

                            {/* Change Profile Image Section */}
                            <div className="border-t border-gray-700 pt-6">
                                <h3 className="text-lg font-semibold mb-3 text-cyan-400">Update Profile Image</h3>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleProfileImageChange}
                                    className="block w-full text-sm text-gray-400
                                        file:mr-4 file:py-2 file:px-4
                                        file:rounded-full file:border-0
                                        file:text-sm file:font-semibold
                                        file:bg-cyan-500/10 file:text-cyan-400
                                        hover:file:bg-cyan-500/20
                                        mb-4"
                                />
                                {profileImagePreview && (
                                    <div className="mb-4 flex justify-center">
                                        <img src={profileImagePreview} alt="Preview" className="w-32 h-32 object-cover rounded-full border-2 border-cyan-500" />
                                    </div>
                                )}
                                <button
                                    onClick={handleUploadProfileImage}
                                    className="w-full bg-green-600 hover:bg-green-700 py-2 rounded transition-colors"
                                    disabled={!profileImage}
                                >
                                    Upload New Image
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {showForm && (
                    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4">
                        <div className="bg-gray-800 p-6 md:p-8 rounded-lg w-full max-w-md relative max-h-[90vh] overflow-y-auto">
                            {/* Close Button */}
                            <button
                                onClick={() => setShowForm(false)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors duration-200"
                                type="button"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            <h2 className="text-2xl font-bold mb-4 pr-8">{editingId ? 'Edit Project' : 'Add Project'}</h2>
                            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                                <input name="title" value={formData.title} onChange={handleInputChange} placeholder="Title" className="p-2 rounded text-black" required />
                                <textarea name="description" value={formData.description} onChange={handleInputChange} placeholder="Description" className="p-2 rounded text-black" required />
                                <input name="techStack" value={formData.techStack} onChange={handleInputChange} placeholder="Tech Stack (comma separated)" className="p-2 rounded text-black" required />
                                <input name="repoLink" value={formData.repoLink} onChange={handleInputChange} placeholder="Repo Link" className="p-2 rounded text-black" />
                                <input name="liveLink" value={formData.liveLink} onChange={handleInputChange} placeholder="Live Link" className="p-2 rounded text-black" />

                                <div className="border-t border-gray-700 pt-4">
                                    <label className="block mb-2 text-sm font-bold">Image Upload</label>
                                    <input
                                        type="file"
                                        name="imageFile"
                                        onChange={handleInputChange}
                                        accept="image/*"
                                        className="p-2 rounded text-white w-full mb-2"
                                    />
                                    <p className="text-xs text-gray-400 mb-2">OR</p>
                                    <input
                                        name="imageUrl"
                                        value={formData.imageUrl}
                                        onChange={handleInputChange}
                                        placeholder="Image URL"
                                        className="p-2 rounded text-black w-full"
                                    />
                                    {imagePreview && (
                                        <div className="mt-2">
                                            <img src={imagePreview} alt="Preview" className="w-full h-32 object-cover rounded" />
                                        </div>
                                    )}
                                </div>

                                <div className="flex justify-end gap-2">
                                    <button type="button" onClick={() => setShowForm(false)} className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded transition-colors">Cancel</button>
                                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition-colors">Save</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 px-12 sm:px-0">
                    {projects.map((project) => (
                        <motion.div
                            key={project._id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="shadow-md shadow-gray-600 rounded-lg duration-200 hover:scale-105 glass p-4 flex flex-col"
                        >
                            {project.image && (
                                <img
                                    src={project.image.startsWith('/uploads') ? `http://localhost:5000${project.image}` : project.image}
                                    alt={project.title}
                                    className="rounded-md duration-200 hover:scale-105 mb-4 w-full h-48 object-cover"
                                />
                            )}
                            <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                            <p className="text-gray-300 text-sm mb-4 grow">{project.description}</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.techStack.map((tech, index) => (
                                    <span key={index} className="text-xs bg-gray-700 px-2 py-1 rounded">{tech}</span>
                                ))}
                            </div>
                            <div className="flex items-center justify-center mt-auto">
                                {project.liveLink && (
                                    <a href={project.liveLink} target="_blank" rel="noreferrer" className="w-1/2 px-6 py-3 m-4 duration-200 hover:scale-105 text-center bg-accent text-primary font-bold rounded-md">
                                        Demo
                                    </a>
                                )}
                                {project.repoLink && (
                                    <a href={project.repoLink} target="_blank" rel="noreferrer" className="w-1/2 px-6 py-3 m-4 duration-200 hover:scale-105 text-center border border-gray-400 rounded-md">
                                        Code
                                    </a>
                                )}
                            </div>
                            {isAdmin && (
                                <div className="flex justify-between mt-4 border-t border-gray-700 pt-4">
                                    <button onClick={() => handleEdit(project)} className="text-yellow-500 hover:text-yellow-400">Edit</button>
                                    <button onClick={() => handleDelete(project._id)} className="text-red-500 hover:text-red-400">Delete</button>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Projects;
