const express = require("express");
const router = express.Router();
const Entreprise = require("../models/Entreprise");

// GET جميع entreprises
router.get("/", async (req, res) => {
  try {
    const entreprises = await Entreprise.find();
    res.json(entreprises);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET entreprise واحد
router.get("/:id", async (req, res) => {
  try {
    const entreprise = await Entreprise.findOne({ id: req.params.id });
    if (!entreprise)
      return res.status(404).json({ message: "Entreprise not found" });
    res.json(entreprise);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST entreprise جديد
router.post("/", async (req, res) => {
  const entreprise = new Entreprise(req.body);
  try {
    const newEntreprise = await entreprise.save();
    res.status(201).json(newEntreprise);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT تعديل entreprise
router.put("/:id", async (req, res) => {
  try {
    const updatedEntreprise = await Entreprise.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true },
    );
    if (!updatedEntreprise)
      return res.status(404).json({ message: "Entreprise not found" });
    res.json(updatedEntreprise);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE entreprise
router.delete("/:id", async (req, res) => {
  try {
    const deletedEntreprise = await Entreprise.findOneAndDelete({
      id: req.params.id,
    });
    if (!deletedEntreprise)
      return res.status(404).json({ message: "Entreprise not found" });
    res.json({ message: "Entreprise deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
