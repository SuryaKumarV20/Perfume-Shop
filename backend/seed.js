// backend/seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    name: "Gucci Bloom",
    price: 120,
    shortDescription: "Floral with jasmine & tuberose",
    description: "Gucci Bloom is a rich floral fragrance featuring jasmine, tuberose, and Rangoon creeper, perfect for a sophisticated feminine touch.",
    image: "https://example.com/gucci.jpg",
  },
  {
    name: "Dior Sauvage",
    price: 150,
    shortDescription: "Fresh bergamot & vanilla blend",
    description: "Dior Sauvage is a powerful and fresh fragrance with notes of bergamot, pepper, and vanilla, crafted for a bold masculine aura.",
    image: "https://example.com/dior.jpg",
  },
  {
    name: "Chanel No. 5",
    price: 200,
    shortDescription: "Classic floral aldehyde",
    description: "An iconic fragrance with floral aldehyde notes, Chanel No. 5 is timeless, elegant, and luxurious.",
    image: "https://example.com/chanel.jpg",
  },
];

const importData = async () => {
  try {
    await connectDB();

    // Clear old data
    await Product.deleteMany();
    console.log("🗑 Old products removed");

    // Insert seed products
    await Product.insertMany(products);
    console.log("✅ Data Imported Successfully!");

    mongoose.connection.close();
  } catch (error) {
    console.error(`❌ Error: ${error}`);
    process.exit(1);
  }
};

importData();
