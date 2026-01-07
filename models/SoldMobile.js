const mongoose = require("mongoose");

module.exports = mongoose.model("SoldMobile",
  new mongoose.Schema({
    mobileRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Mobile"
    },

    make: String,
    model: String,
    imei1: String,
    imei2: String,
    serialNumber: String,

    seller: Object,

    buyer: {
      name: String,
      contact: String,
      govtId: String
    },

    soldAt: {
      type: Date,
      default: Date.now
    }
  })
);
