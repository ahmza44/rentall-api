const { Schema, model } = require("mongoose");

const messageSchema = new Schema({
  id: Number,
  senderId: Number,
  receiverId: Number,
  content: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = model("Message", messageSchema);
