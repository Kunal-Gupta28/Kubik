// Every API prefix in one place
const router = require("express").Router();

router.use("/users", require("./user.routes"));
router.use("/captains", require("./captain.routes"));
router.use("/maps", require("./map.routes"));
router.use("/rides", require("./ride.routes"));
router.use("/payment", require("./payment.routes"));
router.use("/analytics", require("./analytics.routes"));

module.exports = router;
