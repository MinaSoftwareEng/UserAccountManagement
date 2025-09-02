const passport = require("passport");
const User = require("../models/userModel");
const path = require("path");

//Register route
exports.getRegistrationPage = (req, res, next) => {
  res.render("registration", {
    pageTitle: "Create an account",
    path: "/register",
  });
};
exports.postRegistrationPage = async (req, res, next) => {
  try {
    const { username, birthdate, email, password, role, status } = req.body;

    //Check if user already exists
    const existingUser = await User.findOne({ username });

    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User with this username already exists" });
    }

    //Create new user
    const newUser = new User({
      username,
      birthdate,
      email,
      password,
      role: role || "user",
      status: status || "active",
      createdAt: Date.now(),
    });
    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getLoginPage = (req, res, next) => {
  res.render("user_login", {
    pageTitle: "Login",
    path: "/login",
  });
};
exports.postLogout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.session.destroy((err) => {
      if (err) return next(err);
      res.clearCookie("connect.sid");
      res.json({ message: "Logout successful" });
    });
  });
};

exports.postLoginPage = (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(401).json({ message: info.message });
    }
    req.logIn(user, (err) => {
      if (err) return next(err);
      return res.json({
        message: "Login successful",
        user: { id: user._id, email: user.email },
      });
    });
  })(req, res, next); // ← This is the missing invocation
};
