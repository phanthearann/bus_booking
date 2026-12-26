const { Schema, model } = require("mongoose");
const ref = (to) => ({ type: Schema.Types.ObjectId, ref: to, required: true });
const str = { type: String, required: true };
const num = { type: Number, required: true, min: 0 };

exports.Bus = model(
  "Bus",
  new Schema({
    plateNo: { ...str, unique: true },
    type: str,
    seatCount: { ...num, min: 1, max: 60 },
    status: {
      type: String,
      enum: ["active", "maintenance", "inactive"],
      default: "active",
    },
  }),
);
exports.Route = model(
  "Route",
  new Schema({ origin: str, destination: str, durationMin: num }),
);
exports.Schedule = model(
  "Schedule",
  new Schema({
    bus: ref("Bus"),
    route: ref("Route"),
    driver: ref("User"),
    departAt: { type: Date, required: true },
    arriveAt: { type: Date, required: true },
    price: num,
  }),
);
const booking = new Schema(
  {
    user: ref("User"),
    schedule: ref("Schedule"),
    seats: [String],
    amount: num,
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "expired"],
      default: "pending",
    },
    active: { type: Boolean, default: true },
    expiresAt: Date,
    method: String,
    paidAt: Date,
    refund: Number,
  },
  { timestamps: true },
);
// one active booking per seat per schedule
booking.index(
  { schedule: 1, seats: 1 },
  { unique: true, partialFilterExpression: { active: true } },
);
exports.Booking = model("Booking", booking);
