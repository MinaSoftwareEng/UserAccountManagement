const User = require("../models/userModel");
const path = require("path");

exports.homePage = (req, res, next) => {
  const user = req.user;
  res.render("homePage", {
    pageTitle: "Home",
    isAuthenticated: !!user,
    isAdmin: user?.role === "admin",
    isUser: user?.role === "user",
    path: "/",
  });
};

exports.getDashboard = (req, res, next) => {
  res.render("dashboard", {
    pageTitle: "Dashboard",
    currentUser: req.user,
  });
};

exports.getBlockedPage = (req, res) => {
  res.render("blockConfirmation", {
    pageTitle: "Access Blocked",
    blockReason: "You must be an admin to view this page",
  });
};

exports.getAdminPage = async (req, res, next) => {
  const users = await User.getAllUsers();
  res.render("adminPanel", {
    pageTitle: "AdminPanelUser",
    users,
    noUsers: users.length === 0,
  });
};

exports.getUserProfile = async (req, res, next) => {
  const userId = req.params.id;

  try {
    const targetUser = await User.findById(userId); // This is the user being viewed
    const currentUser = req.user; // This is the logged-in admin

    if (!targetUser) {
      return res.status(404).send("User not found");
    }

    res.render("user_profile", {
      pageTitle: `${targetUser.username}'s Profile`,
      targetUser,
      currentUser,
    });
  } catch (error) {
    console.error("Error fetching user profile:", error);
    next(error);
  }
};

exports.getAccountInfo = async (req, res, next) => {
  const currentUser = req.user;

    res.render("profile_info", {
      pageTitle: `${currentUser.username}'s account information`,
      currentUser,
    });
};


