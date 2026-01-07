const mongoose = require("mongoose");

module.exports = mongoose.model("Mobile",
  new mongoose.Schema({
    make: String,
    model: String,

    imei1: { type: String, required: true },
    imei2: String,
    serialNumber: String,

    seller: {
      name: String,
      address: String,
      mobile: String
    },

    status: {
      type: String,
      enum: ["ON_SHELF", "REPAIR"],
      default: "ON_SHELF"
    },

    repairInfo: {
      name: String,
      address: String,
      mobile: String
    },

    history: [
      {
        action: String,
        date: { type: Date, default: Date.now },
        details: Object
      }
    ]
  })
);
