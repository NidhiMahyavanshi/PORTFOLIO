const mongoose = require('mongoose');

const homeSchema = new mongoose.Schema({
  welcomeText: String,
  introText: String,
  name: String,
  tagline: String,
  profileImage: String,
  roles: [String],
  description: String,
  
  socialLinks: {
    facebook: String,
    linkedin: String,
    youtube: String,
    telegram: String
  },
  workingOn: [String]
});

module.exports = mongoose.model('Home', homeSchema);
