const mongoose = require("mongoose");
const Pizza = require("./models/Pizza");
const Ingredient = require("./models/Ingredient");
const fs = require("fs");
const path = require("path");

// Remove BOM from JSON content if present
function stripBOM(content) {
  if (content.charCodeAt(0) === 0xfeff) {
    return content.slice(1);
  }
  return content;
}

async function seed() {
  try {
    // Connect to MongoDB
    await mongoose.connect("mongodb://127.0.0.1:27017/pizzaApp");
    console.log("✅ Connected to MongoDB");

    // Use data folder inside backend
    const pizzasPath = path.join(__dirname, "data/pizza.json");
    const ingredientsPath = path.join(__dirname, "data/ingredients.json");

    // Read & clean JSON files
    const pizzasRaw = stripBOM(fs.readFileSync(pizzasPath, "utf-8").trim());
    const pizzasData = JSON.parse(pizzasRaw);

    const ingredientsRaw = stripBOM(fs.readFileSync(ingredientsPath, "utf-8").trim());
    const ingredientsData = JSON.parse(ingredientsRaw);

    // Clear existing collections
    await Pizza.deleteMany({});
    await Ingredient.deleteMany({});

    // Insert new documents
    await Pizza.insertMany(pizzasData);
    await Ingredient.insertMany(ingredientsData);

    console.log("✅ Seed data inserted successfully!");
  } catch (error) {
    console.error("❌ Error seeding data:", error);
  } finally {
    await mongoose.disconnect();
    console.log("🔌 Disconnected from MongoDB");
  }
}

seed();
