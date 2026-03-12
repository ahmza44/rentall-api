const { Schema, model } = require("mongoose");

const annonceSchema = new Schema({
  id: Number,
  title: String,
  description: String,
  price: Number,
  city: String,
  categoryId: Number,
  ownerId: Number,
  ownerType: { type: String, enum: ["user", "entreprise"] },
  images: [String],
  status: { type: String, enum: ["active", "inactive"] },
  isBoosted: Boolean,
  boostExpireAt: Date,
  views: Number,
  position: { lat: Number, lng: Number },
  createdAt: { type: Date, default: Date.now },
});

module.exports = model("Annonce", annonceSchema);
