const express = require('express');
const multer = require('multer');
const Post = require('../models/Post');
const User = require('../models/User');

const router = express.Router();

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// Create post
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { caption, userId } = req.body;
    const image = req.file ? req.file.filename : null;
    if (!image) return res.status(400).json({ error: 'Image required' });
    const post = new Post({ user: userId, image, caption });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get feed
router.get('/feed', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 }).populate('user', 'username profilePic');
    res.json(posts);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Like post
router.post('/:id/like', async (req, res) => {
  try {
    const { userId } = req.body;
    const post = await Post.findById(req.params.id);
    if (!post.likes.includes(userId)) post.likes.push(userId);
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Comment on post
router.post('/:id/comment', async (req, res) => {
  try {
    const { userId, text } = req.body;
    const post = await Post.findById(req.params.id);
    post.comments.push({ user: userId, text });
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
