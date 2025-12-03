const mongoose = require('mongoose');

const AdminSchema = new mongoose.Schema({
    password: {
        type: String,
        required: true,
        default: 'Mu2005351' // Default password
    },
    profileImage: {
        type: String,
        default: '/images/profile.jpg' // Default image path
    },
    theme: {
        type: String,
        default: 'cyan', // Default theme
        enum: ['cyan', 'purple', 'gold'] // Available themes
    }
});

module.exports = mongoose.model('Admin', AdminSchema);
