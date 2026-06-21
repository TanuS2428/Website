const express = require('express');
const router = express.Router();
const Photo = require('../models/Photo');
const upload = require('../config/multer');
const fs = require('fs');
const path = require('path');

// @route   GET /api/photos
// @desc    Get all non-secret gallery photos
router.get('/', async (req, res) => {
  try {
    const photos = await Photo.find({ isSecret: false }).sort({ createdAt: -1 });
    res.json(photos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/photos/check-password
// @desc    Check password and return secret photos if correct
router.post('/check-password', async (req, res) => {
  try {
    const { password } = req.body;
    const secretPassword = process.env.SURPRISE_PASSWORD || 'papa@123';

    if (password !== secretPassword) {
      return res.status(401).json({ message: 'Incorrect password, please try again ❤️' });
    }

    // Find the secret photo(s)
    const secretPhotos = await Photo.find({ isSecret: true }).sort({ createdAt: -1 });
    res.json({
      success: true,
      photos: secretPhotos
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/photos
// @desc    Upload a photo (supports isSecret flag)
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { caption, isSecret } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload an image file.' });
    }

    const imageUrl = `/uploads/${req.file.filename}`;
    const newPhoto = new Photo({
      url: imageUrl,
      caption: caption || '',
      isSecret: isSecret === 'true' || isSecret === true
    });

    const savedPhoto = await newPhoto.save();
    res.status(201).json(savedPhoto);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @route   DELETE /api/photos/:id
// @desc    Delete a photo
router.delete('/:id', async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id);
    if (!photo) {
      return res.status(404).json({ message: 'Photo not found' });
    }

    // Delete image file if exists
    const imagePath = path.join(__dirname, '..', photo.url);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    await Photo.findByIdAndDelete(req.params.id);
    res.json({ message: 'Photo deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
