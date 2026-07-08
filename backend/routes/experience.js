const express = require('express');
const router = express.Router();
const Experience = require('../models/Experience');
const { requireAdminAuth } = require('../middleware/auth');
const { getData, isMongoConnected, setData } = require('../utils/dataStore');

const defaultExperience = {
  technologies: [
    { id: 1, logo: "/html.png", name: "HTML", category: "Frontend", level: 54 },
    { id: 2, logo: "/css.jpg", name: "CSS", category: "Frontend", level: 80 },
    { id: 3, logo: "/javascript.png", name: "JavaScript", category: "Frontend", level: 88 },
    { id: 4, logo: "/reactjs.png", name: "React", category: "Frontend", level: 21 },
    { id: 5, logo: "/java.png", name: "Java", category: "Backend", level: 85 },
    { id: 6, logo: "/springBoot.jpg", name: "Spring Boot", category: "Backend", level: 76 },
    { id: 7, logo: "/node.png", name: "Node.js", category: "Backend", level: 34 },
    { id: 8, logo: "/mongodb.jpg", name: "MongoDB", category: "Database", level: 77 },
    { id: 9, logo: "/oracle.png", name: "Oracle", category: "Database", level: 77 },
  ],
};

router.get('/', async (req, res) => {
  try {
    if (!isMongoConnected()) {
      return res.json(getData('experience', defaultExperience));
    }

    let experience = await Experience.findOne();

    if (!experience) {
      experience = new Experience(defaultExperience);
      await experience.save();
    }

    res.json(experience);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', requireAdminAuth, async (req, res) => {
  try {
    const technology = req.body;

    if (!technology?.name || !technology?.logo) {
      return res.status(400).json({ message: 'Technology name and logo are required' });
    }

    if (!isMongoConnected()) {
      const experience = getData('experience', defaultExperience);
      const nextId = Math.max(0, ...experience.technologies.map((item) => item.id || 0)) + 1;
      const newTechnology = {
        id: nextId,
        name: technology.name,
        logo: technology.logo,
        category: technology.category || 'Frontend',
        level: Number(technology.level) || 0,
      };

      const nextExperience = setData('experience', {
        technologies: [...experience.technologies, newTechnology],
      });

      return res.status(201).json({
        message: 'Technology created successfully',
        technology: newTechnology,
        experience: nextExperience,
      });
    }

    let experience = await Experience.findOne();

    if (!experience) {
      experience = new Experience({ technologies: [] });
    }

    const nextId = Math.max(0, ...experience.technologies.map((item) => item.id || 0)) + 1;
    const newTechnology = {
      id: nextId,
      name: technology.name,
      logo: technology.logo,
      category: technology.category || 'Frontend',
      level: Number(technology.level) || 0,
    };

    experience.technologies.push(newTechnology);
    await experience.save();

    res.status(201).json({
      message: 'Technology created successfully',
      technology: newTechnology,
      experience,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', requireAdminAuth, async (req, res) => {
  try {
    const technologyId = Number(req.params.id);

    if (!isMongoConnected()) {
      const experience = getData('experience', defaultExperience);
      const technology = experience.technologies.find((item) => item.id === technologyId);

      if (!technology) {
        return res.status(404).json({ message: 'Technology not found' });
      }

      const nextTechnologies = experience.technologies.map((item) =>
        item.id === technologyId
          ? {
              ...item,
              name: req.body.name ?? item.name,
              logo: req.body.logo ?? item.logo,
              category: req.body.category ?? item.category,
              level: req.body.level === undefined ? item.level : Number(req.body.level),
            }
          : item
      );
      const nextExperience = setData('experience', { technologies: nextTechnologies });

      return res.json({
        message: 'Technology updated successfully',
        technology: nextTechnologies.find((item) => item.id === technologyId),
        experience: nextExperience,
      });
    }

    const experience = await Experience.findOne();

    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }

    const technology = experience.technologies.find((item) => item.id === technologyId);

    if (!technology) {
      return res.status(404).json({ message: 'Technology not found' });
    }

    technology.name = req.body.name ?? technology.name;
    technology.logo = req.body.logo ?? technology.logo;
    technology.category = req.body.category ?? technology.category;
    technology.level = req.body.level === undefined ? technology.level : Number(req.body.level);

    await experience.save();

    res.json({ message: 'Technology updated successfully', technology, experience });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/:id', requireAdminAuth, async (req, res) => {
  try {
    const technologyId = Number(req.params.id);

    if (!isMongoConnected()) {
      const experience = getData('experience', defaultExperience);
      const nextTechnologies = experience.technologies.filter((item) => item.id !== technologyId);

      if (nextTechnologies.length === experience.technologies.length) {
        return res.status(404).json({ message: 'Technology not found' });
      }

      return res.json({
        message: 'Technology deleted successfully',
        experience: setData('experience', { technologies: nextTechnologies }),
      });
    }

    const experience = await Experience.findOne();

    if (!experience) {
      return res.status(404).json({ message: 'Experience not found' });
    }

    const existingCount = experience.technologies.length;
    experience.technologies = experience.technologies.filter((item) => item.id !== technologyId);

    if (experience.technologies.length === existingCount) {
      return res.status(404).json({ message: 'Technology not found' });
    }

    await experience.save();

    res.json({ message: 'Technology deleted successfully', experience });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/', async (req, res) => {
  try {
    const { technologies } = req.body;

    if (!Array.isArray(technologies)) {
      return res.status(400).json({ message: 'Technologies must be an array' });
    }

    const nextTechnologies = technologies.map((technology, index) => ({
      id: technology.id || index + 1,
      name: technology.name,
      logo: technology.logo,
      category: technology.category || 'Frontend',
      level: Number(technology.level) || 0,
    }));

    if (!isMongoConnected()) {
      const experience = setData('experience', { technologies: nextTechnologies });
      return res.json({ message: 'Experience updated successfully', experience });
    }

    let experience = await Experience.findOne();

    if (experience) {
      experience.technologies = nextTechnologies;
    } else {
      experience = new Experience({ technologies: nextTechnologies });
    }

    await experience.save();

    res.json({ message: 'Experience updated successfully', experience });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
