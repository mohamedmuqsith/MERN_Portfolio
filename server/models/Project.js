const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  techStack: {
    type: [String],
    required: true,
  },
  repoLink: {
    type: String,
    required: false,
  },
  liveLink: {
    type: String,
    required: false,
  },
  image: {
    type: String, // URL or path to image
    required: false,
  }
});

module.exports = mongoose.model('Project', ProjectSchema);
