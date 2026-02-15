const express = require('express');
const User = require('../models/User');

const router = express.Router();

// Follow user
router.post('/:id/follow', async (req, res) => {
  try {
    const { userId } = req.body;
    const userToFollow = await User.findById(req.params.id);
    const user = await User.findById(userId);
    if (!userToFollow || !user) return res.status(404).json({ error: 'User not found' });
    if (!userToFollow.followers.includes(userId)) userToFollow.followers.push(userId);
    if (!user.following.includes(req.params.id)) user.following.push(req.params.id);
    await userToFollow.save();
    await user.save();
    res.json({ message: 'Followed', userToFollow });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Unfollow user
router.post('/:id/unfollow', async (req, res) => {
  try {
    const { userId } = req.body;
    const userToUnfollow = await User.findById(req.params.id);
    const user = await User.findById(userId);
    if (!userToUnfollow || !user) return res.status(404).json({ error: 'User not found' });
    userToUnfollow.followers = userToUnfollow.followers.filter(f => f.toString() !== userId);
    user.following = user.following.filter(f => f.toString() !== req.params.id);
    await userToUnfollow.save();
    await user.save();
    res.json({ message: 'Unfollowed', userToUnfollow });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
