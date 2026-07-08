const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema(
  {
  technologies: [
    {
    id: Number,
    name: String,
    logo: String,

    category: {
      type: String,
      enum: ['Frontend', 'Backend', 'Database', 'Tools'],
      default: 'Frontend'
    },

    level: {
      type: Number,
      min: 0,
      max: 100,
      default: 80
    }

  }]
  
}, { timestamps: true });

module.exports = mongoose.model('Experience', experienceSchema);
