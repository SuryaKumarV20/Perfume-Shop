import mongoose from "mongoose";
import Product from "../models/Product.js";

const seedProducts = [
  {
    name: "Aqua Essence",
    description: "Fresh aquatic fragrance with citrus notes.",
    price: 49.99,
    image: "https://picsum.photos/300/300?random=1",
    sizes: ["30ml", "50ml", "100ml"],
    rating: 4.5,
  },
  {
    name: "Velour Noir",
    description: "Warm spicy perfume with hints of vanilla.",
    price: 69.99,
    image: "https://picsum.photos/300/300?random=2",
    sizes: ["50ml", "100ml"],
    rating: 4.7,
  },
  {
    name: "Floral Bliss",
    description: "Romantic floral scent with rose and jasmine.",
    price: 59.99,
    image: "https://picsum.photos/300/300?random=3",
    sizes: ["30ml", "50ml"],
    rating: 4.3,
  },
];

(async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/perfumeShop");
    console.log("MongoDB connected for seeding...");

    await Product.deleteMany({});
    await Product.insertMany(seedProducts);

    console.log("Database seed completed!");
  } catch (err) {
    console.error("Error seeding database:", err);
  } finally {
    await mongoose.disconnect();
  }
})();
