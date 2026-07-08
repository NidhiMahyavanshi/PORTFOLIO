const express = require('express');
const router = express.Router();
const About = require('../models/About');
const { getData, isMongoConnected, setData } = require('../utils/dataStore');

const defaultAbout = {
  intro: "Hello, I'm a passionate Web Developer and final year IT student with a strong interest in the MERN Stack (MongoDB, Express.js, React.js, Node.js). With a solid academic background in Information Technology, I focus on building responsive, user-friendly, and modern web applications.",
  education: [
    "Bachelor of Information Technology (BSc.IT), UTU, 2022 - 2025",
    "Master's Degree in Information Technology, UTU, Expected 2026",
    "Higher Secondary (12th), [School Name], 2022",
    "Secondary School (10th), [School Name], 2020"
  ],
  skills: [
    "Proficient in HTML, CSS, JavaScript, and React.js",
    "Experienced with Node.js, Express.js, and MongoDB",
    "Strong understanding of web development concepts and REST APIs",
    "Familiar with Git, GitHub, and Visual Studio Code",
    "Strong problem-solving skills and logical thinking",
    "Effective communicator and team collaborator"
  ],
  experience: [
    "Developed Personal Portfolio Website using React.js showcasing projects and skills",
    "Built CRUD Web Applications using MERN Stack",
    "Implemented Contact Form with API integration",
    "Completed academic mini-projects focused on full stack development",
    "Continuously learning and practicing advanced web development concepts"
  ],
  achievements: [
    "Successfully completed MSCIT Certification",
    "Developed multiple web-based projects using modern technologies",
    "Completed online courses in MERN Stack and Web Development",
    "Actively improving coding skills through practice and projects"
  ],
  mission: "My mission is to leverage my technical skills and creativity to build innovative and efficient web applications that meet user needs and industry standards. I am committed to continuous learning, professional growth, and contributing positively to the software development field by delivering high-quality solutions."
};

router.get('/', async (req, res) => {
  try {
    if (!isMongoConnected()) {
      return res.json(getData('about', defaultAbout));
    }

    let about = await About.findOne();
    if (!about)
       {
      about = new About(defaultAbout);
      await about.save();
    }

    res.json(about);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/', async (req, res) => {
  try {
    const { intro, education, skills, experience, achievements, mission } = req.body;
    const nextAbout = { intro, education, skills, experience, achievements, mission };

    if (!isMongoConnected()) {
      return res.json(setData('about', nextAbout));
    }
    
    let about = await About.findOne();
    if (about) {
      about.intro = intro;
      about.education = education;
      about.skills = skills;
      about.experience = experience;
      about.achievements = achievements;
      about.mission = mission;
      await about.save();
    } else {
      about = new About({ intro, education, skills, experience, achievements, mission });
      await about.save();
    }
    res.json(about);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
