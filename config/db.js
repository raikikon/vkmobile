const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://raikikon:Vkmobile22@entangle.r12kxvw.mongodb.net/entangle"
).then(() => console.log("MongoDB Connected"));
