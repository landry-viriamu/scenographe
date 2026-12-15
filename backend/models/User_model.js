const mongoose = require("mongoose");
//hack avec default pour bypass erreur
const uniqueValidator = require("mongoose-unique-validator").default;

const userSchema = mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

userSchema.plugin(uniqueValidator);

module.exports = mongoose.model("User", userSchema);
