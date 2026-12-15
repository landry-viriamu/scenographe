const mongoose = require("mongoose");

const playidsSchema = mongoose.Schema({
  _id: { type: String, required: true },
  ids: { type: Array, required: true },
});

module.exports = mongoose.model("playids", playidsSchema);
