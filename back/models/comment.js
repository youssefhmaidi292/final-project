const mongoose = require('mongoose');

const commentschema = new mongoose.Schema({
  user: { type: mongoose.Types.ObjectId, ref: 'user' },
  product: { type: mongoose.Types.ObjectId, ref: 'product', required: true },
  comment: { type: String, required: true }
}, { timestamps: true, versionKey: false });

const commentmodel = mongoose.model('comment', commentschema);
module.exports = commentmodel;
