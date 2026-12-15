const mongoose = require("mongoose");

const resourceSchema = mongoose.Schema({
  _id: { type: String, required: true },
  metaData: { type: Object, required: true },
  characters: { type: Array, required: true },
  actors: { type: Array, required: true },
  costumes: { type: Array, required: true },
  props: { type: Array, required: true },
});

module.exports = mongoose.model("resource", resourceSchema);
