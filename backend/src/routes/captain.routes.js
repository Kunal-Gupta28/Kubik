const router = require("express").Router();
const captainController = require("../controllers/captain.controller");
const { authCaptain } = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");
const validate = require("../middlewares/validate.middleware");
const rules = require("../validators/captain.validator");

router.post("/register", rules.register, validate(), captainController.registerCaptain);
router.post("/login", rules.login, validate(), captainController.loginCaptain);
router.get("/logout", authCaptain, captainController.logoutCaptain);

router.get("/profile", authCaptain, captainController.getCaptainProfile);
router.put("/update-profile", authCaptain, captainController.updatateProfile);
router.post("/upload-profile-image", authCaptain, upload.single("image"), captainController.uploadImage);

module.exports = router;
