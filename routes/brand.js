const router = require("express").Router();
const Brand = require("../models/Brand");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

router.post("/brand/add", auth, admin, async (req, res) => {
  res.json(await Brand.create(req.body));
});

router.get("/brand", auth, async (_, res) => {
  res.json(await Brand.find());
});

module.exports = router;
