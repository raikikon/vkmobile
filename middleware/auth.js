const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    req.user = jwt.verify(req.headers.authorization, "SECRET");
    next();
  } catch {
    res.status(401).json({ error: "Unauthorized" });
  }
};
