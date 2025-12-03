const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Project = require('./models/Project');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio';

mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB connected for seeding'))
    .catch(err => console.error('MongoDB connection error:', err));

const projects = [
    {
        title: 'Udemy Clone',
        description: 'Developed a Udemy clone using HTML, CSS, and React, creating a structured and visually appealing interface. Implemented key features such as course listings, dynamic content rendering, and responsive design.',
        techStack: ['HTML', 'CSS', 'React'],
        repoLink: 'https://github.com/mohamedmuqsith/Udemy-React',
        liveLink: '', // Add if available
    },
    {
        title: 'Greenden – E-commerce Website for Plants',
        description: 'Developed a fully responsive e-commerce website using HTML, Tailwind CSS, and JavaScript. Leveraged Tailwind CSS to create a structured and visually consistent layout.',
        techStack: ['HTML', 'Tailwind CSS', 'JavaScript'],
        repoLink: 'https://github.com/mohamedmuqsith/greeden-tailwind',
        liveLink: '', // Add if available
    }
];

const seedDB = async () => {
    try {
        await Project.deleteMany({});
        await Project.insertMany(projects);
        console.log('Database seeded successfully');
    } catch (err) {
        console.error('Error seeding database:', err);
    } finally {
        mongoose.connection.close();
    }
};

seedDB();
