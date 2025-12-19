const mongoose = require("mongoose");

const PizzaSchema = new mongoose.Schema({
  id: String,
  name: String,
  type: String,
  price: Number,
  description: String,
  ingredients: [String],
  topping: [String],
  image: String,
});

module.exports = mongoose.model("Pizza", PizzaSchema);
