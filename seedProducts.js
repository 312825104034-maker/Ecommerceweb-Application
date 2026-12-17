
require("dotenv").config();

const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  {
    name: "Smart Watch",
    description: "Stylish smart watch with fitness tracking features.",
    price: 1499,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    category: "Electronics",
    stock: 20
  },
  {
    name: "Headphones",
    description: "Comfortable headphones with excellent sound quality.",
    price: 999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    category: "Electronics",
    stock: 25
  },
  {
    name: "Backpack",
    description: "Durable backpack for college and travel.",
    price: 799,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
    category: "Accessories",
    stock: 15
  },
  {
    name: "Camera",
    description: "Digital camera for capturing memorable moments.",
    price: 2499,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
    category: "Electronics",
    stock: 10
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Product.insertMany(products);

    console.log("Sample products added successfully!");

  } catch (error) {
    console.log("Error:", error.message);

  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();
