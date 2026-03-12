const { Schema, model } = require("mongoose");

const entrepriseSchema = new Schema({
  id: Number,
  name: String,
  email: String,
  type: String,
  city: String,
  phone: Number,
  nom_commercial: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = model("Entreprise", entrepriseSchema);
