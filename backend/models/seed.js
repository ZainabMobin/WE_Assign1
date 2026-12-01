import "dotenv/config";
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  prod_id: { type: Number, unique: true, index: true },
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  amount_stock: { type: Number, required: true, min: 0, default: 0 },
  categories: [{ type: String, trim: true }],
  colours: [{ type: String, trim: true }],
});

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password_hash: { type: String, required: true },
  role: { type: String, enum: ["student", "staff"], required: true },
});

const Product = mongoose.model("Product", productSchema);
const User = mongoose.model("User", userSchema);

const PRODUCTS = [
  { prod_id: 1, name: "Spotlight", description: "18W golden beam, adjustable mount", amount_stock: 20, categories: ["Electronics", "Staging"], colours: ["Gold"] },
  { prod_id: 2, name: "Flood Light", description: "20W wide-angle LED, IP65 rated", amount_stock: 20, categories: ["Electronics"], colours: ["White"] },
  { prod_id: 3, name: "Velvet Carpet", description: "Linen-backed crimson runner, 10m roll", amount_stock: 20, categories: ["Staging"], colours: ["Red"] },
  { prod_id: 4, name: "Speakers", description: "150dB peak SPL, dual XLR/TRS input", amount_stock: 20, categories: ["Electronics"], colours: [] },
  { prod_id: 5, name: "Microphone", description: "-54dBV/Pa sensitivity", amount_stock: 20, categories: ["Electronics"], colours: [] },
  { prod_id: 6, name: "RGB LED Strip", description: "Flexible 5m strip", amount_stock: 20, categories: ["Electronics", "Staging"], colours: ["Red", "Green", "Blue"] },
  { prod_id: 7, name: "Gaffer Roll", description: "50mm matte cloth tape, 25m roll", amount_stock: 20, categories: [], colours: ["Orange"] },
];

const USERS = [
  { email: "tariq.depot@nust.edu.pk", password_hash: "$2y$10$UOQkVNj3/xvYedU9wZGXTeCoK6MmR7WTux62oqbQc8RcI9jy3gtXK", role: "staff" },
  { email: "ayesha.depot@nust.edu.pk", password_hash: "$2y$10$rex0wbPWCns5CWhUlYdUDuJXloenKptYppf5zZHIFKAYcxQnco0Zm", role: "staff" },
  { email: "aa.bese24seecs@nust.edu.pk", password_hash: "$2y$10$44fB0j0NvvrW9H5lreuZZODHJ9MiBzKVI6Amu4JV2/hFoTzWnHUCu", role: "student" },
  { email: "bb.bese26seecs@nust.edu.pk", password_hash: "$2y$10$5stUGVL7NRM6RO.JMnlQ7OxYREMA5mIM4F.8Lga69n6Nonhtsf/9G", role: "student" },
  { email: "cc.beee23seecs@nust.edu.pk", password_hash: "$2y$10$BCW8HycHpGLLxc..vlc.wuzV1ioJ18golMbYzg5Wq27tl83wE2ULa", role: "student" },
  { email: "dd.beee23seecs@nust.edu.pk", password_hash: "$2y$10$OJ7/oGx9YDHLkG.Wp9b7Bu7yFTGQ.ULThqFAttnlln2CNL4CxnLa2", role: "student" },
  { email: "ee.bsds25seecs@nust.edu.pk", password_hash: "$2y$10$3aXfca0kpoZklURaJizcW.sNiXkvcWYx3tDOqcpRAhvTqJzbaM/zK", role: "student" },
  { email: "ff.bese24seecs@nust.edu.pk", password_hash: "$2y$10$rFbA34rOpyYeCbmWRUkWDuN6X.bUQtO.UCqYeCgA0efl0FG/QJr6G", role: "student" },
];

async function runSeed() {
  await mongoose.connect(process.env.MONGODB_URI);

  for (const prod of PRODUCTS) {
    await Product.updateOne({ prod_id: prod.prod_id }, { $set: prod }, { upsert: true });
  }

  for (const user of USERS) {
    await User.updateOne({ email: user.email }, { $set: user }, { upsert: true });
  }

  console.log("Seeded GearRig MongoDB collections successfully.");
  await mongoose.disconnect();
}

runSeed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});