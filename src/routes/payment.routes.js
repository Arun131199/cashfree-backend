const express = require("express");
const router = express.Router();

const {
  handleCreateOrder,
  handleVerifyPayment,
  handleWebhook,
} = require("../controllers/payment.controller");

const { validateCheckout } = require("../middlewares/validate.middleware");

router.post("/create-order", validateCheckout, handleCreateOrder);

router.get("/verify", handleVerifyPayment);

router.post("/webhook", handleWebhook);

module.exports = router;