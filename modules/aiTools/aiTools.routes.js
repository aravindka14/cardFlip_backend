const express = require("express");
const router = new express.Router();
const cardController = require("./aiTools.controller");
const jwtMiddleware = require('../../middlewares/jwtMiddleware')

// get aiTools
router.get("/getAllAiTools",jwtMiddleware, cardController.getAiToolsController);
// post aiTools
router.post("/addAiTools",jwtMiddleware, cardController.addAiToolsController)
// delete aiTools
router.delete('/:id/deleteAiTools',jwtMiddleware, cardController.deleteAiToolsController)

module.exports = router;