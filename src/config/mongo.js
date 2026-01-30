const mongoose = require("mongoose");

async function connectMongo() {
  await mongoose.connect(process.env.MONGO_URL);
  console.log("MongoDB connected");
}

module.exports = connectMongo;
