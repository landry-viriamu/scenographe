const mongoose = require("mongoose");

const playdataSchema = mongoose.Schema({
  _id: { type: String, required: true },
  playMetadata: { type: Object, required: true },
  acts: { type: Array, required: true },
});

module.exports = mongoose.model("playdata", playdataSchema);
