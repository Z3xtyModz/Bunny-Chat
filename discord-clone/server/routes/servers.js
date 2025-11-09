const express = require('express');
const ServerModel = require('../models/Server');
const Channel = require('../models/Channel');

const router = express.Router();

router.get('/', async (req, res) => {
  const list = await ServerModel.find().lean();
  res.json(list);
});

router.post('/', async (req, res) => {
  const { name } = req.body;
  try {
    const s = new ServerModel({ name, owner: req.user.id });
    await s.save();
    const c = new Channel({ server: s._id, name: 'general' });
    await c.save();
    res.json({ server: s, defaultChannel: c });
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/:id/channels', async (req, res) => {
  const channels = await Channel.find({ server: req.params.id }).lean();
  res.json(channels);
});

module.exports = router;
