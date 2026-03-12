const express = require("express");
const router = express.Router();
const Comment = require("../models/Comment");

// GET جميع comments
router.get("/", async (req, res) => {
  try {
    const comments = await Comment.find();
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET comment واحد
router.get("/:id", async (req, res) => {
  try {
    const comment = await Comment.findOne({ id: req.params.id });
    if (!comment) return res.status(404).json({ message: "Comment not found" });
    res.json(comment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST comment جديد
router.post("/", async (req, res) => {
  const comment = new Comment(req.body);
  try {
    const newComment = await comment.save();
    res.status(201).json(newComment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT تعديل comment
router.put("/:id", async (req, res) => {
  try {
    const updatedComment = await Comment.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true },
    );
    if (!updatedComment)
      return res.status(404).json({ message: "Comment not found" });
    res.json(updatedComment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE comment
router.delete("/:id", async (req, res) => {
  try {
    const deletedComment = await Comment.findOneAndDelete({
      id: req.params.id,
    });
    if (!deletedComment)
      return res.status(404).json({ message: "Comment not found" });
    res.json({ message: "Comment deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
