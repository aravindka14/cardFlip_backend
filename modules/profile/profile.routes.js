const express = require("express")
const router = new express.Router()
const profileController = require("./profile.controller")
const jwtMiddleware = require("../../middlewares/jwtMiddleware")
const multerMiddleware = require("../../middlewares/multerMiddleware")

// get profile by user id
router.get("/getProfile",jwtMiddleware, profileController.getProfileController)
// create profile
router.post("/addProfile",jwtMiddleware,multerMiddleware.single('userImg'), profileController.createProfileController)

module.exports = router