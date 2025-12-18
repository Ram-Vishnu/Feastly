// backend/src/controllers/orderController.js
import Order from "../models/Order.js";

export async function createOrder(req, res) {
  try {
    const { restaurantId, items, totals, address, paymentMethod } = req.body;

    const order = await Order.create({
      userId: req.user._id,
      restaurantId,
      items,
      totals,
      address,
      paymentMethod,
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export async function getMyOrders(req, res) {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate("restaurantId", "name")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
