const express = require("express");
const router = new express.Router();
const cardController = require("./aiTools.controller");

// get aiTools
router.get("/getAllAiTools", cardController.getAiToolsController);
// post aiTools
router.post("/addAiTools", cardController.addAiToolsController)
// delete aiTools
router.delete('/deleteAiTools/:id', cardController.deleteAiToolsController)

module.exports = router;