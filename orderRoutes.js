const router = require("express").Router();
const Cart = require("../models/Cart");
const Order = require("../models/Order");
const auth = require("../middleware/auth");

router.post("/", auth, async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user._id });
  const order = await Order.create({ userId: req.user._id, items: cart.items });
  cart.items = [];
  await cart.save();
  res.json(order);
});

router.get("/", auth, async (req, res) => {
  res.json(await Order.find({ userId: req.user._id }));
});

module.exports = router;