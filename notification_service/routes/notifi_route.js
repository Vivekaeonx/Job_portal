const express = require("express");
const router = express.Router();
const notificationController = require("../controller/noti_contro");

router.post("/send-email", notificationController.sendEmail);

module.exports = router;
