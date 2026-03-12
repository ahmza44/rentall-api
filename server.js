const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose
  .connect("mongodb://localhost:27017/rentall")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Test route
app.get("/", (req, res) => res.send("RentAll API is running"));

// Routes
app.use("/api/users", require("./routes/users"));
app.use("/api/annonces", require("./routes/annonces"));
app.use("/api/entreprises", require("./routes/entreprises"));
app.use("/api/categories", require("./routes/categories"));
app.use("/api/messages", require("./routes/messages"));
app.use("/api/notifications", require("./routes/notifications"));
app.use("/api/comments", require("./routes/comments"));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
