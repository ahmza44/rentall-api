const { Schema, model } = require("mongoose");

const notificationSchema = new Schema({
  id: Number,
  userId: Number,
  content: String,
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

module.exports = model("Notification", notificationSchema);
