const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB connected");

const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log("Server running on port 3000");
  });
})
.catch(err => {
  console.error("Mongo connection error:", err);
  process.exit(1);
});

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: String
  },
  { collection: "customers" }
);

const User = mongoose.model("User", userSchema);

app.get("/info", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

