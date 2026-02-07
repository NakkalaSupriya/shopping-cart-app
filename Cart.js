const mongoose = require("mongoose");
module.exports = mongoose.model("Cart", {
  userId: mongoose.Types.ObjectId,
  items: [mongoose.Types.ObjectId]
});