const Contact = require('../models/Contact');
const { isMongoConnected } = require('../config/db');
const store = require('../store');

const createContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    if (isMongoConnected()) {
      const contact = await Contact.create({ name, email, subject, message });
      return res.status(201).json({ success: true, message: 'Message sent successfully', contact });
    }

    const contact = {
      _id: String(store.getNextContactId()),
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString()
    };
    store.contacts.push(contact);

    res.status(201).json({ success: true, message: 'Message sent successfully', contact });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const getContacts = async (req, res) => {
  try {
    if (isMongoConnected()) {
      const contacts = await Contact.find().sort({ createdAt: -1 }).limit(100);
      return res.json({ success: true, count: contacts.length, contacts });
    }
    const sorted = [...store.contacts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 100);
    res.json({ success: true, count: sorted.length, contacts: sorted });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { createContact, getContacts };
