const router = require('express').Router();
const { isAuthenticated, requireRole } = require("../middleware/user_authentication");
const userController = require('../controllers/users_info');
const authController = require("../controllers/authController");


router.get(
  "/home",
  userController.homePage,
);
router.get(
  "/dashboard",
  isAuthenticated,
  requireRole("user", "admin"),
  userController.getDashboard
);

router.get(
  "/adminPanel",
  isAuthenticated,
  requireRole("admin"),
  userController.getAdminPage
);

router.get(
  "/profile/:id",
  isAuthenticated,
  requireRole("user","admin"),
  userController.getUserProfile
);

router.get(
  "/userProfile",
  isAuthenticated,
  requireRole("user"),
  userController.getAccountInfo
);

router.get("/blockMessage", userController.getBlockedPage);

router.get("/register", authController.getRegistrationPage);

router.post("/register", authController.postRegistrationPage);

router.get("/login", authController.getLoginPage);

router.post("/login", authController.postLoginPage);

router.post("/logout", authController.postLogout);
module.exports = router;