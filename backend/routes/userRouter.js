const express = require("express");
const urouter = express.Router();
const userController = require("../controllers/userController");

urouter.get("/", userController.getUsers);
//urouter.post("/signin", userController.signIn);
urouter.post("/", userController.signUp);
urouter.put("/update-name", userController.updateName);
urouter.put("/update-email", userController.updateEmail);
urouter.put("/update-phone", userController.updatePhone);
urouter.put("/update-password", userController.updatePassword);
//urouter.get("/reset-password/:token", userController.verifyResetToken);
//urouter.put("/reset-password/:token", userController.resetPassword);

module.exports = urouter;