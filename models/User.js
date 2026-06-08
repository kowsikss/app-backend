const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({

  name: String,

  email: String,

  password: String,

  role: {

    type: String,

    enum: [
      "admin",
      "collector",
      "verifier"
    ],

    default: "collector"

  }

});

module.exports = mongoose.model(
  "User",
  UserSchema
);