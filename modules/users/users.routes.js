const express = require("express");
const router = new express.Router();
const userController = require("./users.controller");

// create user
router.post(`/createUser`,userController.createController);
// login
router.post(`/login`,userController.loginController)
// get all users
router.get(`/getAllUsers`,userController.getAllUsersController)

module.exports = router