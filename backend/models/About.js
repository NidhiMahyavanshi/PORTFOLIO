const mongoose = require('mongoose');

const AboutSchema = new mongoose.Schema(
  {
  intro: {
    type: String,
    default: ""
  },

  education: [{
    type: String
  }],

  skills: [{
    type: String
  }],

  experience: [{
    type: String
  }],

  achievements: [{
    type: String
  }],

  mission: {
    type: String,
    default: ""
  }
  
}, { timestamps: true });

module.exports = mongoose.model('About', AboutSchema);
