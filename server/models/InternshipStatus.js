const mongoose = require('mongoose');

const InternshipStatusSchema = new mongoose.Schema({
    status: {
        type: String,
        enum: ['Internship', 'Mentorship', 'Working', 'Available'],
        default: 'Internship'
    },
    title: {
        type: String,
        default: 'MERN Stack Development'
    },
    pdfLink: {
        type: String,
        default: ''
    },
    oneDriveLink: {
        type: String,
        default: ''
    },
    startDate: {
        type: Date,
        default: Date.now
    },
    duration: {
        type: String,
        default: '6 months'
    }
});

module.exports = mongoose.model('InternshipStatus', InternshipStatusSchema);
