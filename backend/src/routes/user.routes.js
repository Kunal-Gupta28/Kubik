const router = require("express").Router();
const userController = require("../controllers/user.controller");
const { authUser } = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");
const validate = require("../middlewares/validate.middleware");
const rules = require("../validators/user.validator");

router.post("/register", rules.register, validate(), userController.registerUser);
router.post("/login", rules.login, validate(), userController.loginUser);
router.get("/logout", userController.logoutUser);

router.get("/profile", authUser, userController.getUserProfile);
router.put("/update-profile", authUser, userController.updateProfile);
router.post("/upload-profile-image", authUser, upload.single("image"), userController.uploadImage);

module.exports = router;
