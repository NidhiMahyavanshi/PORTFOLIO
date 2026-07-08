const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  projects: [{
    id: Number,
    name: String,
    logo: String,
    description: String,
    videoUrl: String,
    code: String,
    technologies: [String]
  }]
});

module.exports = mongoose.model('Portfolio', portfolioSchema);
