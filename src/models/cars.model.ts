import { Schema, model } from "mongoose";

// child / related data
const ReviewSchema = new Schema({
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const CarSchema = new Schema({
  make: { type: String, required: true },   // e.g. Toyota
  model: { type: String, required: true },  // e.g. Corolla
  year: { type: Number, required: true },   // e.g. 2020
  reviews: [ReviewSchema],                  // related data
});
//found reason i forgot the comma on year. the error came back after refresh.
export default model("Car", CarSchema);
