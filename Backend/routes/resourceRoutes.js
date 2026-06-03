const express = require('express');
const router = express.Router();
const Resource = require('./models/Resource');

// Get all resources
router.get('/', async (req, res) => {
  try {
    const resources = await Resource.find();
    res.json(resources);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch resources' });
  }
});

// Add a new resource
router.post('/', async (req, res) => {
  const { title, author, publicationDate, type, image } = req.body;
  try {
    const newResource = new Resource({ title, author, publicationDate, type, image });
    await newResource.save();
    res.status(201).json({ message: 'Resource added successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add resource' });
  }
});

// Delete a resource
router.delete('/:id', async (req, res) => {
  try {
    await Resource.findByIdAndDelete(req.params.id);
    res.json({ message: 'Resource deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete resource' });
  }
});

module.exports = router;
