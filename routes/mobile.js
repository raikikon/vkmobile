const router = require("express").Router();
const Mobile = require("../models/Mobile");
const SoldMobile = require("../models/SoldMobile");
const auth = require("../middleware/auth");

/* BUY MOBILE */
router.post("/mobile/buy", auth, async (req, res) => {
  const mobile = await Mobile.create({
    ...req.body,
    history: [{ action: "BOUGHT", details: req.body }]
  });
  res.json(mobile);
});

/* SHELF LIST */
router.get("/mobile/shelf", auth, async (_, res) => {
  res.json(await Mobile.find({ status: "ON_SHELF" }));
});

/* SEND TO REPAIR */
router.post("/mobile/:id/repair", auth, async (req, res) => {
  const mobile = await Mobile.findById(req.params.id);
  mobile.status = "REPAIR";
  mobile.repairInfo = req.body;
  mobile.history.push({ action: "REPAIR_SENT", details: req.body });
  await mobile.save();
  res.json(mobile);
});

/* REPAIR → BACK TO SHELF */
router.post("/mobile/:id/repair/back-to-shelf", auth, async (req, res) => {
  const mobile = await Mobile.findById(req.params.id);

  if (mobile.status !== "REPAIR")
    return res.status(400).json({ error: "Not in repair" });

  mobile.status = "ON_SHELF";
  mobile.repairInfo = undefined;
  mobile.history.push({
    action: "REPAIR_COMPLETED",
    details: { remarks: req.body?.remarks }
  });

  await mobile.save();
  res.json(mobile);
});

/* SELL MOBILE → MOVE TO SOLD TABLE */
router.post("/mobile/:id/sell", auth, async (req, res) => {
  const mobile = await Mobile.findById(req.params.id);

  await SoldMobile.create({
    mobileRef: mobile._id,
    make: mobile.make,
    model: mobile.model,
    imei1: mobile.imei1,
    imei2: mobile.imei2,
    serialNumber: mobile.serialNumber,
    seller: mobile.seller,
    buyer: req.body
  });

  await Mobile.findByIdAndDelete(req.params.id);

  res.json({ message: "Mobile sold successfully" });
});

/* SOLD LIST */
router.get("/mobile/sold", auth, async (_, res) => {
  res.json(await SoldMobile.find().sort({ soldAt: -1 }));
});

module.exports = router;
