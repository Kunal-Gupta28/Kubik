const router = require("express").Router();
const paymentController = require("../controllers/payment.controller");
const validate = require("../middlewares/validate.middleware");
const rules = require("../validators/payment.validator");

router.post("/create-order", rules.createOrder, validate("error"), paymentController.createOrder);
router.post("/verify", rules.verify, validate("error"), paymentController.verifyPayment);

module.exports = router;
