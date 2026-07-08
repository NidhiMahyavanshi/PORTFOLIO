const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const { getData, isMongoConnected, setData } = require('../utils/dataStore');

const saveContactToFile = (contact) => {
  const contacts = getData('contacts', []);
  setData('contacts', [contact, ...contacts]);
};

router.post('/', async (req, res) => {
  try {
    const name = (req.body.name || '').trim();
    const email = (req.body.email || '').trim();
    const message = (req.body.message || '').trim();

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }

    const newContact = {
      _id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name,
      email: email.toLowerCase(),
      message,
      createdAt: new Date().toISOString(),
    };

    saveContactToFile(newContact);

    if (isMongoConnected()) {
      try {
        await Contact.create({
          name: newContact.name,
          email: newContact.email,
          message: newContact.message,
          createdAt: newContact.createdAt,
        });
      } catch (mongoError) {
        console.warn('MongoDB contact backup failed:', mongoError.message);
      }
    }

    res.json({ message: 'Message sent successfully', contact: newContact });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    res.json(getData('contacts', []));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const contacts = getData('contacts', []);
    setData(
      'contacts',
      contacts.filter((contact) => contact._id !== req.params.id)
    );

    res.json({ message: 'Message deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
