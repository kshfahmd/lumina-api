const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  verifyEmail,
  forgotPassword,
  resetPassword,
} = require("../controllers/authController");
const validate = require("../middleware/validateMiddleware");
const {
  registerSchema,
  loginSchema,
  resetPasswordSchema,
  forgotPasswordSchema,
} = require("../validators/authValidator");

router.post("/register", validate(registerSchema), registerUser);
router.put("/verifyemail/:token", verifyEmail);
router.post("/login", validate(loginSchema), loginUser);
router.post("/forgotpassword", validate(forgotPasswordSchema), forgotPassword);
router.put(
  "/resetpassword/:resetToken",
  validate(resetPasswordSchema),
  resetPassword,
);

module.exports = router;
