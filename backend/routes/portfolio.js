const express = require('express');
const router = express.Router();
const Portfolio = require('../models/Portfolio');
const { requireAdminAuth } = require('../middleware/auth');
const { getData, isMongoConnected, setData } = require('../utils/dataStore');

const defaultPortfolio = {
  projects: [
    {
      id: 1,
      name: "MongoDB",
      logo: "/mongodb.jpg",
      description: "Database integration with Mongoose for scalable applications",
      videoUrl: "https://www.youtube.com/embed/pWbMrx5rVBE?rel=0",
      code: `// MongoDB Integration Example\nconst mongoose = require('mongoose');\nconst userSchema = new mongoose.Schema({\n  name: String,\n  email: String,\n  projects: [String],\n});\nconst User = mongoose.model('User', userSchema);\n\nasync function getUserData() {\n  return await User.find();\n}`,
      technologies: ["MongoDB", "Mongoose"],
    },
    {
      id: 2,
      name: "Express",
      logo: "/express.png",
      description: "RESTful API development with Express.js framework",
      videoUrl: "https://www.youtube.com/embed/L72fhGm1tfE?rel=0",
      code: `// Express API Example\nconst express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.get('/api/projects', (req, res) => {\n  res.json({ projects: ['Portfolio', 'Dashboard', 'Analytics'] });\n});\n\napp.listen(5000, () => console.log('Server running'));`,
      technologies: ["Node.js", "Express"],
    },
    {
      id: 3,
      name: "ReactJS",
      logo: "/reactjs.png",
      description: "Modern UI development with React components and hooks",
      videoUrl: "https://www.youtube.com/embed/w7ejDZ8SWv8?rel=0",
      code: `// ReactJS Component Example\nimport React from 'react';\n\nfunction PortfolioCard({ title }) {\n  return <div className='card'>{title}</div>;\n}\n\nexport default PortfolioCard;`,
      technologies: ["React", "JSX"],
    },
    {
      id: 4,
      name: "NodeJS",
      logo: "/node.png",
      description: "Server-side JavaScript runtime environment",
      videoUrl: "https://www.youtube.com/embed/TlB_eWDSMt4?rel=0",
      code: `// NodeJS Server Example\nconst http = require('http');\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'text/plain' });\n  res.end('Portfolio System Running');\n});\nserver.listen(3000);`,
      technologies: ["Node.js"],
    },
    {
      id: 5,
      name: "Python",
      logo: "/python.webp",
      description: "Versatile programming language for web and data",
      videoUrl: "https://www.youtube.com/embed/_uQrJ0TkZlc?rel=0",
      code: `# Python Example\ndef build_portfolio():\n    projects = ['Web App', 'API', 'Data Analysis']\n    return projects\n\nprint(build_portfolio())`,
      technologies: ["Python"],
    },
    {
      id: 6,
      name: "Java",
      logo: "/java.png",
      description: "Object-oriented programming language for enterprise",
      videoUrl: "https://www.youtube.com/embed/grEKMHGYyns?rel=0",
      code: `// Java Example\npublic class Portfolio {\n  public static void main(String[] args) {\n    System.out.println("Portfolio Management System");\n  }\n}`,
      technologies: ["Java"],
    },
  ],
};

router.get('/', async (req, res) => {
  try {
    if (!isMongoConnected()) {
      return res.json(getData('portfolio', defaultPortfolio));
    }

    let portfolio = await Portfolio.findOne();

    if (!portfolio) {
      portfolio = new Portfolio(defaultPortfolio);
      await portfolio.save();
    } else {
      let updated = false;
      portfolio.projects = portfolio.projects.map((project) => {
        const defaultProj = defaultPortfolio.projects.find(
          (dp) => dp.id === project.id || dp.name === project.name
        );
        if (defaultProj) {
          if (!project.code || !project.code.trim()) {
            project.code = defaultProj.code;
            updated = true;
          }
          if (!project.technologies || project.technologies.length === 0) {
            project.technologies = defaultProj.technologies;
            updated = true;
          }
        }
        return project;
      });

      if (updated) {
        await portfolio.save();
      }
    }

    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', requireAdminAuth, async (req, res) => {
  try {
    const project = req.body;

    if (!project?.name || !project?.logo) {
      return res.status(400).json({ error: 'Project name and logo are required' });
    }

    if (!isMongoConnected()) {
      const portfolio = getData('portfolio', defaultPortfolio);
      const nextId = Math.max(0, ...portfolio.projects.map((item) => item.id || 0)) + 1;
      const newProject = {
        id: nextId,
        name: project.name,
        logo: project.logo,
        description: project.description || '',
        videoUrl: project.videoUrl || '',
        code: project.code || '',
        technologies: Array.isArray(project.technologies) ? project.technologies : [],
      };
      const nextPortfolio = setData('portfolio', {
        projects: [...portfolio.projects, newProject],
      });

      return res.status(201).json({ message: 'Project created successfully', project: newProject, portfolio: nextPortfolio });
    }

    let portfolio = await Portfolio.findOne();

    if (!portfolio) {
      portfolio = new Portfolio({ projects: [] });
    }

    const nextId = Math.max(0, ...portfolio.projects.map((item) => item.id || 0)) + 1;
    const newProject = {
      id: nextId,
      name: project.name,
      logo: project.logo,
      description: project.description || '',
      videoUrl: project.videoUrl || '',
      code: project.code || '',
      technologies: Array.isArray(project.technologies) ? project.technologies : [],
    };

    portfolio.projects.push(newProject);
    await portfolio.save();

    res.status(201).json({ message: 'Project created successfully', project: newProject, portfolio });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', requireAdminAuth, async (req, res) => {
  try {
    const projectId = Number(req.params.id);

    if (!isMongoConnected()) {
      const portfolio = getData('portfolio', defaultPortfolio);
      const project = portfolio.projects.find((item) => item.id === projectId);

      if (!project) {
        return res.status(404).json({ error: 'Project not found' });
      }

      const nextProjects = portfolio.projects.map((item) =>
        item.id === projectId
          ? {
              ...item,
              name: req.body.name ?? item.name,
              logo: req.body.logo ?? item.logo,
              description: req.body.description ?? item.description,
              videoUrl: req.body.videoUrl ?? item.videoUrl,
              code: req.body.code ?? item.code,
              technologies: Array.isArray(req.body.technologies) ? req.body.technologies : item.technologies,
            }
          : item
      );
      const nextPortfolio = setData('portfolio', { projects: nextProjects });

      return res.json({
        message: 'Project updated successfully',
        project: nextProjects.find((item) => item.id === projectId),
        portfolio: nextPortfolio,
      });
    }

    const portfolio = await Portfolio.findOne();

    if (!portfolio) {
      return res.status(404).json({ error: 'Portfolio not found' });
    }

    const project = portfolio.projects.find((item) => item.id === projectId);

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    project.name = req.body.name ?? project.name;
    project.logo = req.body.logo ?? project.logo;
    project.description = req.body.description ?? project.description;
    project.videoUrl = req.body.videoUrl ?? project.videoUrl;
    project.code = req.body.code ?? project.code;
    project.technologies = Array.isArray(req.body.technologies)
      ? req.body.technologies
      : project.technologies;

    await portfolio.save();

    res.json({ message: 'Project updated successfully', project, portfolio });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', requireAdminAuth, async (req, res) => {
  try {
    const projectId = Number(req.params.id);

    if (!isMongoConnected()) {
      const portfolio = getData('portfolio', defaultPortfolio);
      const nextProjects = portfolio.projects.filter((item) => item.id !== projectId);

      if (nextProjects.length === portfolio.projects.length) {
        return res.status(404).json({ error: 'Project not found' });
      }

      return res.json({
        message: 'Project deleted successfully',
        portfolio: setData('portfolio', { projects: nextProjects }),
      });
    }

    const portfolio = await Portfolio.findOne();

    if (!portfolio) {
      return res.status(404).json({ error: 'Portfolio not found' });
    }

    const existingCount = portfolio.projects.length;
    portfolio.projects = portfolio.projects.filter((item) => item.id !== projectId);

    if (portfolio.projects.length === existingCount) {
      return res.status(404).json({ error: 'Project not found' });
    }

    await portfolio.save();

    res.json({ message: 'Project deleted successfully', portfolio });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/', requireAdminAuth, async (req, res) => {
  try {
    const { projects } = req.body;

    if (!isMongoConnected()) {
      const portfolio = setData('portfolio', { projects });
      return res.json({ message: 'Portfolio updated successfully', portfolio });
    }

    let portfolio = await Portfolio.findOne();

    if (portfolio) {
      portfolio.projects = projects;
      await portfolio.save();
    } else {
      portfolio = new Portfolio({ projects });
      await portfolio.save();
    }

    res.json({ message: 'Portfolio updated successfully', portfolio });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
