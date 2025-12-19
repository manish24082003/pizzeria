const express = require("express");
const router = express.Router();
const CartItem = require("../models/CartItem");

// Add item to cart (if pizza exists, increase quantity)
router.post("/", async (req, res) => {
  console.log("POST /api/cart body:", req.body); // <-- debug log
  try {
    const { pizzaId, pizzaName, price, image } = req.body;

    if (!pizzaId || !pizzaName || price === undefined || price === null) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    let item = await CartItem.findOne({ pizzaId });

    if (item) {
      item.quantity += 1;
      await item.save();
      return res.json(item);
    } else {
      item = new CartItem({ pizzaId, pizzaName, price, quantity: 1, image });
      await item.save();
      return res.status(201).json(item);
    }
  } catch (error) {
    console.error("Error in POST /api/cart:", error);
    res.status(500).send("Server error");
  }
});

// Get all items in cart
router.get("/", async (req, res) => {
  try {
    const items = await CartItem.find();
    res.json(items);
  } catch (error) {
    res.status(500).send("Server error");
  }
});

// Update quantity for a cart item
router.put("/:id", async (req, res) => {
  try {
    const { quantity } = req.body;
    const item = await CartItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    item.quantity = quantity;
    await item.save();
    res.json(item);
  } catch (error) {
    res.status(500).send("Server error");
  }
});

// Delete cart item
router.delete("/:id", async (req, res) => {
  try {
    await CartItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Item removed" });
  } catch (error) {
    res.status(500).send("Server error");
  }
});

// Clear all cart items
router.delete("/", async (req, res) => {
  try {
    await CartItem.deleteMany({});
    res.json({ message: "Cart cleared" });
  } catch (error) {
    res.status(500).send("Server error");
  }
});

module.exports = router;
