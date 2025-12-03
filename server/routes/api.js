const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const nodemailer = require('nodemailer');
const Project = require('../models/Project');
const Contact = require('../models/Contact');
const About = require('../models/About');
const Skill = require('../models/Skill');
const InternshipStatus = require('../models/InternshipStatus');

// Email configuration
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

// Create uploads directory if it doesn't exist
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer for file upload
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    fileFilter: function (req, file, cb) {
        const allowedTypes = /jpeg|jpg|png|gif|webp/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Only image files are allowed!'));
        }
    },
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// GET /api/projects
router.get('/projects', async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/contact
router.post('/contact', async (req, res) => {
    const { name, email, message } = req.body;

    try {
        // Save to database
        const newContact = new Contact({
            name,
            email,
            message,
        });

        const savedContact = await newContact.save();

        // Send email notification
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            subject: `New Portfolio Contact from ${name}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
                    <div style="background-color: #ffffff; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                        <h2 style="color: #0891b2; border-bottom: 3px solid #06b6d4; padding-bottom: 10px; margin-bottom: 20px;">
                            New Contact Form Submission
                        </h2>
                        
                        <div style="margin: 20px 0;">
                            <p style="margin: 10px 0;"><strong style="color: #374151;">Name:</strong> <span style="color: #1f2937;">${name}</span></p>
                            <p style="margin: 10px 0;"><strong style="color: #374151;">Email:</strong> <a href="mailto:${email}" style="color: #0891b2; text-decoration: none;">${email}</a></p>
                        </div>
                        
                        <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; border-left: 4px solid #06b6d4; margin-top: 20px;">
                            <h3 style="color: #374151; margin-top: 0;">Message:</h3>
                            <p style="color: #1f2937; line-height: 1.6; white-space: pre-wrap;">${message}</p>
                        </div>
                        
                        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center; color: #6b7280; font-size: 12px;">
                            <p>Sent from your Portfolio Contact Form</p>
                        </div>
                    </div>
                </div>
            `
        };

        // Try to send email (don't fail the request if email fails)
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log('Email sending error:', error);
            } else {
                console.log('Email sent:', info.response);
            }
        });

        res.status(201).json(savedContact);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// GET /api/about
router.get('/about', async (req, res) => {
    try {
        const about = await About.findOne();
        if (!about) {
            // Return default content if no about document exists
            return res.json({
                paragraph1: 'Enthusiastic Frontend Developer skilled in HTML, CSS, JavaScript, React.js, and Tailwind CSS, committed to building high-performance web applications. Proficient in Git and GitHub for version control and team collaboration. Passionate about writing clean, maintainable code and continuously learning emerging technologies.',
                paragraph2: 'I have completed my MERN full stack web development course at Error Makes Clever and hold an HND in Software Engineering from ESOFT Metro Campus. I have built various projects including a Udemy Clone and an E-commerce website for plants.',
                portfolioLink: 'https://drive.google.com/file/d/18tw0AAKza4gkhu1tRoRPg-DdRvrOQac7/view?usp=sharing'
            });
        }
        res.json(about);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/skills
router.get('/skills', async (req, res) => {
    try {
        const skills = await Skill.find().sort({ delay: 1 });
        res.json(skills);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


const Admin = require('../models/Admin');

// ... (existing imports)

// Initialize Admin (Run this once or check on server start)
const initializeAdmin = async () => {
    try {
        const admin = await Admin.findOne();
        if (!admin) {
            const newAdmin = new Admin();
            await newAdmin.save();
            console.log('Admin initialized with default credentials');
        }
    } catch (err) {
        console.error('Admin initialization error:', err);
    }
};
initializeAdmin();

// Middleware for dynamic password check
const checkPassword = async (req, res, next) => {
    const password = req.headers['x-admin-password'];
    try {
        const admin = await Admin.findOne();
        if (admin && admin.password === password) {
            next();
        } else {
            res.status(401).json({ message: 'Unauthorized: Incorrect password' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Server error during authentication' });
    }
};

// Admin Routes

// POST /api/admin/login
router.post('/admin/login', async (req, res) => {
    const { password } = req.body;
    try {
        const admin = await Admin.findOne();
        if (admin && admin.password === password) {
            res.json({ success: true });
        } else {
            res.status(401).json({ success: false, message: 'Incorrect password' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT /api/admin/password
router.put('/admin/password', async (req, res) => {
    const { oldPassword, newPassword } = req.body;
    try {
        const admin = await Admin.findOne();
        if (!admin) {
            return res.status(404).json({ message: 'Admin not found' });
        }

        // Verify old password
        if (admin.password !== oldPassword) {
            return res.status(401).json({ success: false, message: 'Current password is incorrect' });
        }

        // Update to new password
        admin.password = newPassword;
        await admin.save();
        res.json({ success: true, message: 'Password updated successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/admin/image
router.get('/admin/image', async (req, res) => {
    try {
        const admin = await Admin.findOne();
        res.json({ image: admin ? admin.profileImage : '/images/profile.jpg' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT /api/admin/image
router.put('/admin/image', checkPassword, upload.single('image'), async (req, res) => {
    try {
        const admin = await Admin.findOne();
        if (!admin) return res.status(404).json({ message: 'Admin not found' });

        if (req.file) {
            admin.profileImage = `/uploads/${req.file.filename}`;
            await admin.save();
            res.json({ success: true, image: admin.profileImage });
        } else {
            res.status(400).json({ message: 'No image uploaded' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/admin/theme
router.get('/admin/theme', async (req, res) => {
    try {
        const admin = await Admin.findOne();
        res.json({ theme: admin ? admin.theme : 'cyan' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT /api/admin/theme
router.put('/admin/theme', checkPassword, async (req, res) => {
    const { theme } = req.body;
    try {
        const admin = await Admin.findOne();
        if (!admin) return res.status(404).json({ message: 'Admin not found' });

        admin.theme = theme;
        await admin.save();
        res.json({ success: true, theme: admin.theme });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// GET /api/internship-status (public - anyone can view)
router.get('/internship-status', async (req, res) => {
    try {
        let status = await InternshipStatus.findOne();

        // Initialize with default if doesn't exist
        if (!status) {
            status = new InternshipStatus({
                status: 'Internship',
                title: 'MERN Stack Development',
                duration: '6 months',
                startDate: new Date()
            });
            await status.save();
        }

        res.json(status);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT /api/internship-status (admin only)
router.put('/internship-status', checkPassword, async (req, res) => {
    const { status, title, pdfLink, oneDriveLink, startDate, duration } = req.body;

    try {
        let internshipStatus = await InternshipStatus.findOne();

        if (!internshipStatus) {
            internshipStatus = new InternshipStatus();
        }

        if (status) internshipStatus.status = status;
        if (title) internshipStatus.title = title;
        if (pdfLink !== undefined) internshipStatus.pdfLink = pdfLink;
        if (oneDriveLink !== undefined) internshipStatus.oneDriveLink = oneDriveLink;
        if (startDate) internshipStatus.startDate = startDate;
        if (duration) internshipStatus.duration = duration;

        await internshipStatus.save();
        res.json({ success: true, data: internshipStatus });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/projects (Create)
router.post('/projects', checkPassword, upload.single('image'), async (req, res) => {
    // ... (rest of the file remains the same, just ensure checkPassword is async compatible if needed, though middleware signature handles it)

    const { title, description, techStack, repoLink, liveLink, imageUrl } = req.body;
    try {
        // If a file was uploaded, use the file path, otherwise use the URL
        const imagePath = req.file
            ? `/uploads/${req.file.filename}`
            : imageUrl || '';

        const newProject = new Project({
            title,
            description,
            techStack: typeof techStack === 'string' ? JSON.parse(techStack) : techStack,
            repoLink,
            liveLink,
            image: imagePath
        });
        const savedProject = await newProject.save();
        res.status(201).json(savedProject);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT /api/projects/:id (Update)
router.put('/projects/:id', checkPassword, upload.single('image'), async (req, res) => {
    try {
        const { title, description, techStack, repoLink, liveLink, imageUrl } = req.body;

        const updateData = {
            title,
            description,
            techStack: typeof techStack === 'string' ? JSON.parse(techStack) : techStack,
            repoLink,
            liveLink
        };

        // If a new file was uploaded, use the new file path
        if (req.file) {
            updateData.image = `/uploads/${req.file.filename}`;
        } else if (imageUrl) {
            // If imageUrl is provided, use it
            updateData.image = imageUrl;
        }
        // Otherwise, keep the existing image

        const updatedProject = await Project.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        );
        res.json(updatedProject);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE /api/projects/:id (Delete)
router.delete('/projects/:id', checkPassword, async (req, res) => {
    try {
        await Project.findByIdAndDelete(req.params.id);
        res.json({ message: 'Project deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT /api/about (Update - create if doesn't exist)
router.put('/about', checkPassword, async (req, res) => {
    const { paragraph1, paragraph2, portfolioLink } = req.body;
    try {
        let about = await About.findOne();
        if (about) {
            // Update existing
            about.paragraph1 = paragraph1;
            about.paragraph2 = paragraph2;
            about.portfolioLink = portfolioLink;
            await about.save();
        } else {
            // Create new
            about = new About({ paragraph1, paragraph2, portfolioLink });
            await about.save();
        }
        res.json(about);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// POST /api/skills (Create)
router.post('/skills', checkPassword, async (req, res) => {
    const { name, icon, color, category, delay } = req.body;
    try {
        const newSkill = new Skill({ name, icon, color, category, delay });
        const savedSkill = await newSkill.save();
        res.status(201).json(savedSkill);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT /api/skills/:id (Update)
router.put('/skills/:id', checkPassword, async (req, res) => {
    try {
        const { name, icon, color, category, delay } = req.body;
        const updatedSkill = await Skill.findByIdAndUpdate(
            req.params.id,
            { name, icon, color, category, delay },
            { new: true }
        );
        res.json(updatedSkill);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE /api/skills/:id (Delete)
router.delete('/skills/:id', checkPassword, async (req, res) => {
    try {
        await Skill.findByIdAndDelete(req.params.id);
        res.json({ message: 'Skill deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
