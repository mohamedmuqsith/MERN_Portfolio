const mongoose = require('mongoose');

const AboutSchema = new mongoose.Schema({
    paragraph1: {
        type: String,
        required: true,
    },
    paragraph2: {
        type: String,
        required: true,
    },
    portfolioLink: {
        type: String,
        required: false,
    }
});

module.exports = mongoose.model('About', AboutSchema);
