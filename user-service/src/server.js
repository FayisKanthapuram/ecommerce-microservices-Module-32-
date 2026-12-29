require("dotenv").config();

const express = require("express");

const app = express();

app.use(express.json());

app.get("/users", (req, res) => {
  res.json({
    message: "UserService is running successfully",
  });
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`UserService running on port ${PORT}`);
});
