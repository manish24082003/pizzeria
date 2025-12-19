const mongoose = require("mongoose");

const CartItemSchema = new mongoose.Schema({
  pizzaId: { type: String, required: true },
  pizzaName: { type: String, required: true },
  quantity: { type: Number, required: true, default: 1 },
  price: { type: Number, required: true },
  image: { type: String },
});

module.exports = mongoose.model("CartItem", CartItemSchema);
