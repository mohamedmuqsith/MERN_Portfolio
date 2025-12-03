const mongoose = require('mongoose');
const Skill = require('./models/Skill');

// Database connection
mongoose.connect('mongodb://localhost:27017/portfolio')

const seedSkills = async () => {
    try {
        // Clear existing skills
        await Skill.deleteMany({});

        const skills = [
            {
                name: 'HTML5',
                icon: 'FaHtml5',
                color: '#E34F26',
                category: 'skills',
                delay: 0
            },
            {
                name: 'CSS3',
                icon: 'FaCss3Alt',
                color: '#1572B6',
                category: 'skills',
                delay: 0.1
            },
            {
                name: 'Tailwind CSS',
                icon: 'SiTailwindcss',
                color: '#06B6D4',
                category: 'skills',
                delay: 0.2
            },
            {
                name: 'Bootstrap',
                icon: 'FaBootstrap',
                color: '#7952B3',
                category: 'skills',
                delay: 0.3
            },
            {
                name: 'JavaScript',
                icon: 'FaJs',
                color: '#F7DF1E',
                category: 'skills',
                delay: 0.4
            },
            {
                name: 'React.js',
                icon: 'FaReact',
                color: '#61DAFB',
                category: 'skills',
                delay: 0.5
            },
            {
                name: 'Node.js',
                icon: 'FaNodeJs',
                color: '#339933',
                category: 'skills',
                delay: 0.6
            },
            {
                name: 'Express.js',
                icon: 'SiExpress',
                color: '#000000',
                category: 'skills',
                delay: 0.7
            },
            {
                name: 'MongoDB',
                icon: 'SiMongodb',
                color: '#47A248',
                category: 'skills',
                delay: 0.8
            },
            {
                name: 'Firebase',
                icon: 'SiFirebase',
                color: '#FFCA28',
                category: 'skills',
                delay: 0.9
            },
            {
                name: 'MySQL',
                icon: 'SiMysql',
                color: '#4479A1',
                category: 'skills',
                delay: 1.0
            },
            {
                name: 'Python',
                icon: 'FaPython',
                color: '#3776AB',
                category: 'skills',
                delay: 1.1
            },
            {
                name: 'Java',
                icon: 'FaJava',
                color: '#007396',
                category: 'skills',
                delay: 1.2
            },
            {
                name: 'Flutter',
                icon: 'SiFlutter',
                color: '#02569B',
                category: 'skills',
                delay: 1.3
            },
            {
                name: 'SQLite',
                icon: 'SiSqlite',
                color: '#003B57',
                category: 'skills',
                delay: 1.4
            },
            {
                name: 'Postman',
                icon: 'SiPostman',
                color: '#FF6C37',
                category: 'skills',
                delay: 1.5
            },
            {
                name: 'Git',
                icon: 'FaGitAlt',
                color: '#F05032',
                category: 'skills',
                delay: 1.6
            },
            {
                name: 'GitHub',
                icon: 'FaGithub',
                color: '#181717',
                category: 'skills',
                delay: 1.7
            },
            {
                name: 'VS Code',
                icon: 'VscVscode',
                color: '#007ACC',
                category: 'tools',
                delay: 0.2
            },
            {
                name: 'Android Studio',
                icon: 'SiAndroidstudio',
                color: '#3DDC84',
                category: 'tools',
                delay: 0.4
            },
            {
                name: 'IntelliJ IDEA',
                icon: 'SiIntellijidea',
                color: '#000000',
                category: 'tools',
                delay: 0.6
            },
            {
                name: 'Antigravity',
                icon: 'VscVscode',
                color: '#FF6B6B',
                category: 'tools',
                delay: 0.8
            },
            {
                name: 'PyCharm',
                icon: 'SiPycharm',
                color: '#21D789',
                category: 'tools',
                delay: 1.0
            }
        ];

        await Skill.insertMany(skills);
        console.log('Skills seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding skills:', error);
        process.exit(1);
    }
};

seedSkills();
