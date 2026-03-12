const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

// GET جميع messages
router.get("/", async (req, res) => {
  try {
    const messages = await Message.find();
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET message واحد
router.get("/:id", async (req, res) => {
  try {
    const message = await Message.findOne({ id: req.params.id });
    if (!message) return res.status(404).json({ message: "Message not found" });
    res.json(message);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST message جديد
router.post("/", async (req, res) => {
  const message = new Message(req.body);
  try {
    const newMessage = await message.save();
    res.status(201).json(newMessage);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT تعديل message
router.put("/:id", async (req, res) => {
  try {
    const updatedMessage = await Message.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true },
    );
    if (!updatedMessage)
      return res.status(404).json({ message: "Message not found" });
    res.json(updatedMessage);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE message
router.delete("/:id", async (req, res) => {
  try {
    const deletedMessage = await Message.findOneAndDelete({
      id: req.params.id,
    });
    if (!deletedMessage)
      return res.status(404).json({ message: "Message not found" });
    res.json({ message: "Message deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
