const express = require("express");
const router = express.Router();
const UserController= require("../controllers/userController");
router.get("/user/:id/profile",UserController.getUserProfile);
router.get("/user/:id/awards",UserController.getUserAwards);
router.get("/user",UserController.getAllUsers);
module.export = router;