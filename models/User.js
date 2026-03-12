const { Schema, model } = require("mongoose");

const userSchema = new Schema({
  id: Number,
  name: String,
  prenom: String,
  email: String,
  password: String,
  telephone: Number,
  genre: String,
  date_naissance: Date,
  carte_identite: String,
  profile_photo: String,
  bio: String,
  role: { type: String, default: "user" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = model("User", userSchema);
