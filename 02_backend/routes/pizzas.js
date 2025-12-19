const express = require("express");
const router = express.Router();
const Pizza = require("../models/Pizza");

router.get("/", async (req, res) => {
  try {
    const pizzas = await Pizza.find();
    res.json(pizzas);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error fetching pizzas" });
  }
});

module.exports = router;
