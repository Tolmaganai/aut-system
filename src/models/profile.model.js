const mongoose = require("mongoose");

const ProfileSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true }, // UUID из PostgreSQL
    fullName: { type: String, default: "" },
    bio: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", ProfileSchema);
