const router = require("express").Router();
const Cart = require("../models/Cart");
const auth = require("../middleware/auth");

router.post("/", auth, async (req, res) => {
  let cart = await Cart.findOne({ userId: req.user._id });
  if (!cart) cart = await Cart.create({ userId: req.user._id, items: [] });
  cart.items.push(req.body.itemId);
  await cart.save();
  res.json(cart);
});

router.get("/", auth, async (req, res) => {
  res.json(await Cart.findOne({ userId: req.user._id }));
});

module.exports = router;