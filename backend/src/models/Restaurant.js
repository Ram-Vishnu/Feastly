// backend/src/models/Restaurant.js
import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    cuisines: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      default: 0,
    },
    eta: {
      type: Number, // delivery time in minutes
      default: 30,
    },
    costForTwo: {
      type: Number,
      required: true,
    },
    isVeg: {
      type: Boolean,
      default: false,
    },
    imageUrl: {
      type: String,
      default: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
    },
    offer: {
      type: String,
      default: "",
    },
    location: {
      type: String,
      default: "Chennai",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Restaurant", restaurantSchema);
