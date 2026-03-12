const { Schema, model } = require("mongoose");

const categorySchema = new Schema({
  id: Number,
  name: String,
  icon: String,
});

module.exports = model("Category", categorySchema);
