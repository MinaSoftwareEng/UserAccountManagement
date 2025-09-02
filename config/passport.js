const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const User = require("../models/userModel");

//Local strategy configuration
passport.use(
  new LocalStrategy({ usernameField: 'email', passwordField: 'password' }, async (email, password, done) => {
    try {
      //find user
      const user = await User.findOne({ email: email });

      if (!user) {
        return done(null, false, { message: "Incorrect username or password." });
      }
      //Check password
      const isMatch = await user.isValidPassword(password);
      if (!isMatch) {
        return done(null, false, { message: "Incorrect username or password." });
      }

      //Authentication successful
      return done(null, user);
    } catch (err) {
      return done(err);
    }
  })
);

//Serialize user for the session
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err);
  }
});
module.exports = passport;