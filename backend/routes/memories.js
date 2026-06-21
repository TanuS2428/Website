const express = require('express');
const router = express.Router();
const Memory = require('../models/Memory');
const upload = require('../config/multer');
const fs = require('fs');
const path = require('path');

// @route   GET /api/memories
// @desc    Get all memories
router.get('/', async (req, res) => {
  try {
    const memories = await Memory.find().sort({ createdAt: 1 });
    res.json(memories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/memories
// @desc    Create a new memory
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { title, description, year } = req.body;
    
    if (!title || !description || !year) {
      return res.status(400).json({ message: 'Title, description and year are required.' });
    }

    let imageUrl = '';
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const newMemory = new Memory({
      title,
      description,
      year,
      imageUrl
    });

    const savedMemory = await newMemory.save();
    res.status(201).json(savedMemory);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   PUT /api/memories/:id
// @desc    Update a memory
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const { title, description, year } = req.body;
    const memory = await Memory.findById(req.params.id);
    
    if (!memory) {
      return res.status(404).json({ message: 'Memory not found' });
    }

    if (title) memory.title = title;
    if (description) memory.description = description;
    if (year) memory.year = year;

    if (req.file) {
      // Remove old image if exists
      if (memory.imageUrl) {
        const oldImagePath = path.join(__dirname, '..', memory.imageUrl);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      memory.imageUrl = `/uploads/${req.file.filename}`;
    }

    const updatedMemory = await memory.save();
    res.json(updatedMemory);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   DELETE /api/memories/:id
// @desc    Delete a memory
router.delete('/:id', async (req, res) => {
  try {
    const memory = await Memory.findById(req.params.id);
    if (!memory) {
      return res.status(404).json({ message: 'Memory not found' });
    }

    // Delete image file if exists
    if (memory.imageUrl) {
      const imagePath = path.join(__dirname, '..', memory.imageUrl);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Memory.findByIdAndDelete(req.params.id);
    res.json({ message: 'Memory deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
