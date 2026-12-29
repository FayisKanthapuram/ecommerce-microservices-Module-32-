require("dotenv").config();

const express = require("express");

const app = express();

app.use(express.json());

app.get("/orders", (req, res) => {
  res.json({
    message: "OrderService v2 is running on AWS EC2",
  });
});

const PORT = process.env.PORT || 5002;

app.listen(PORT, () => {
  console.log(`OrderService running on port ${PORT}`);
});
