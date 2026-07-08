const express = require('express');
const router = express.Router();
const Home = require('../models/Home');
const { getData, isMongoConnected, setData } = require('../utils/dataStore');

const defaultHome = {
  welcomeText: "Welcome In My Feed",
  introText: "Hello, I'm a",
  name: "Nidhi",
  tagline: "Web Developer",
  profileImage: "/photo.avif",
  roles: ["Developer", "Programmer", "Coder"],
  description:
    "Hello, I'm Nidhi, a passionate Web Developer and final year IT student with a strong interest in the MERN Stack (MongoDB, Express.js, React.js, Node.js). With a solid academic background in Information Technology, I focus on building responsive, user-friendly, and modern web applications. I am dedicated to creating impactful software solutions that deliver great user experience and real-world value.",
  socialLinks: {
    facebook: "https://www.facebook.com/",
    linkedin: "https://www.linkedin.com/",
    youtube: "https://www.youtube.com/",
    telegram: "https://t.me/",
  },
  workingOn: ["MongoDB", "Express", "React", "Node.js"],
};

// GET home data
router.get('/', async (req, res) => {
  try {
    if (!isMongoConnected()) {
      return res.json(getData('home', defaultHome));
    }

    let home = await Home.findOne();
    if (!home) {
      home = new Home(defaultHome);
      await home.save();
    }
    res.json(home);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update home data
router.put('/', async (req, res) => {
  try {
    const data = req.body;

    if (!isMongoConnected()) {
      const home = setData('home', { ...getData('home', defaultHome), ...data });
      return res.json({ message: 'Home updated successfully', home });
    }

    let home = await Home.findOne();
    
    if (home) {
      Object.assign(home, data);
      await home.save();
    } else {
      home = new Home(data);
      await home.save();
    }
    
    res.json({ message: 'Home updated successfully', home });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
