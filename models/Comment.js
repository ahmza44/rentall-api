const { Schema, model } = require("mongoose");

const commentSchema = new Schema({
  id: Number,
  annonceId: Number,
  userId: Number,
  content: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = model("Comment", commentSchema);
