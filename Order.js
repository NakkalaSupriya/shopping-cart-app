const mongoose = require("mongoose");
module.exports = mongoose.model("Order", {
  userId: mongoose.Types.ObjectId,
  items: [mongoose.Types.ObjectId],
  createdAt: { type: Date, default: Date.now }
});