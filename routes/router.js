const express = require("express");
const router = express.Router();

// sample route
router.get("/test", (req, res) => {
  res.send("Router working ✅");
});

module.exports = router;   