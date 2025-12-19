const express = require("express");
const router = express.Router();
const Ingredient = require("../models/Ingredient");

router.get("/", async (req, res) => {
  try {
    const ingredients = await Ingredient.find();
    res.json(ingredients);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error fetching ingredients" });
  }
});

module.exports = router;
