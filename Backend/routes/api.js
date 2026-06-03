const express = require('express');
const router = express.Router();

// Example: GET endpoint
router.get('/resources', (req, res) => {
  res.json([{ id: 1, name: 'Sample Resource' }]);
});

// Example: POST endpoint
router.post('/resources', (req, res) => {
  const newResource = req.body;
  res.status(201).json({ success: true, data: newResource });
});

module.exports = router;
