const express = require("express");
const router = new express.Router();
const cardController = require("./aiTools.controller");

// get aiTools
router.get("/aiTools", cardController.getAiToolsController);

module.exports = router;