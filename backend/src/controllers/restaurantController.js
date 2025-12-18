// backend/src/controllers/restaurantController.js
import Restaurant from "../models/Restaurant.js";
import MenuItem from "../models/MenuItem.js";

export async function listRestaurants(req, res) {
  try {
    const { search, cuisine, isVeg, minRating, sortBy, hasOffer, costRange } = req.query;

    // Build filter object
    const filter = {};

    // Search by name, cuisines
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { cuisines: { $regex: search, $options: "i" } },
      ];
    }

    // Filter by veg
    if (isVeg === "true") {
      filter.isVeg = true;
    }

    // Filter by rating
    if (minRating) {
      filter.rating = { $gte: parseFloat(minRating) };
    }

    // Filter by offers
    if (hasOffer === "true") {
      filter.offer = { $ne: "" };
    }

    // Filter by cost
    if (costRange === "under300") {
      filter.costForTwo = { $lte: 300 };
    }

    // Build sort
    let sortOption = {};
    if (sortBy === "eta") {
      sortOption = { eta: 1 }; // fastest first
    } else if (sortBy === "rating") {
      sortOption = { rating: -1 }; // highest first
    } else {
      sortOption = { rating: -1 }; // default: relevance (by rating)
    }

    const restaurants = await Restaurant.find(filter).sort(sortOption);
    res.json(restaurants);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function getRestaurantById(req, res) {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) {
      return res.status(404).json({ message: "Restaurant not found" });
    }
    res.json(restaurant);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function getMenu(req, res) {
  try {
    const items = await MenuItem.find({ restaurantId: req.params.id });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
