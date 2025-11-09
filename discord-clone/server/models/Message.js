const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const MessageSchema = new Schema({
  channel: { type: Schema.Types.ObjectId, ref: 'Channel' },
  author: { type: Schema.Types.ObjectId, ref: 'User' },
  authorName: { type: String },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Message', MessageSchema);
