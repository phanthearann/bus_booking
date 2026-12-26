const { Schema, model } = require("mongoose");

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: String,
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: [
        "admin",
        "manager",
        "ticket_seller",
        "ticket_checker",
        "driver",
        "customer",
      ],
      default: "customer",
    },
  },
  { timestamps: true },
);

module.exports = model("User", userSchema);
