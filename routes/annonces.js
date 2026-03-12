const express = require("express");
const router = express.Router();
const Annonce = require("../models/Annonce");

// GET جميع annonces
router.get("/", async (req, res) => {
  try {
    const annonces = await Annonce.find();
    res.json(annonces);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET annonce واحد
router.get("/:id", async (req, res) => {
  try {
    const annonce = await Annonce.findOne({ id: req.params.id });
    if (!annonce) return res.status(404).json({ message: "Annonce not found" });
    res.json(annonce);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST annonce جديد
router.post("/", async (req, res) => {
  const annonce = new Annonce(req.body);
  try {
    const newAnnonce = await annonce.save();
    res.status(201).json(newAnnonce);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT تعديل annonce
router.put("/:id", async (req, res) => {
  try {
    const updatedAnnonce = await Annonce.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true },
    );
    if (!updatedAnnonce)
      return res.status(404).json({ message: "Annonce not found" });
    res.json(updatedAnnonce);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE annonce
router.delete("/:id", async (req, res) => {
  try {
    const deletedAnnonce = await Annonce.findOneAndDelete({
      id: req.params.id,
    });
    if (!deletedAnnonce)
      return res.status(404).json({ message: "Annonce not found" });
    res.json({ message: "Annonce deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
