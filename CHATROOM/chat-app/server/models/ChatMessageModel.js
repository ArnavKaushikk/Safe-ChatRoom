const mongoose = require("mongoose");
const User = require('./User');
const MessageSchema = mongoose.Schema(
  {
    message: {
      text: { 
        type: String, required: true 
    },
    },
    reciever:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);
module.exports = mongoose.model("Message", MessageSchema);
