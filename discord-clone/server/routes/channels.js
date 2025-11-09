const express = require('express');
const Channel = require('../models/Channel');
const Message = require('../models/Message');

const router = express.Router();

// create channel
router.post('/', async (req, res) => {
  const { serverId, name } = req.body;
  try {
    const c = new Channel({ server: serverId, name });
    await c.save();
    res.json(c);
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
});

// list messages for a channel
router.get('/:id/messages', async (req, res) => {
  const messages = await Message.find({ channel: req.params.id }).sort({ createdAt: 1 }).lean();
  res.json(messages);
});

module.exports = router;
