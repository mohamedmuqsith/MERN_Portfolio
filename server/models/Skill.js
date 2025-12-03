const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    icon: {
        type: String,
        required: true,
    },
    color: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        enum: ['skills', 'tools'],
        required: true,
    },
    delay: {
        type: Number,
        required: true,
    }
});

module.exports = mongoose.model('Skill', SkillSchema);
