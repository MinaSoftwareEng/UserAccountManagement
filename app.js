const express = require("express");
const session = require("express-session");
const passport = require("passport");
const userRoutes = require("./routes/user_routes");
const mongoose = require('mongoose');
const path = require('path');
require("dotenv").config();
const app = express();

const port = process.env.PORT;
const db = process.env.MONGO_URI;
const secret = process.env.SESSION_SECRET;
const MongoStore = require("connect-mongo");


mongoose
  .connect(db, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => console.error("MongoDB connection error: ", err));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json()); //For parsing application/json
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(
  session({
    secret: secret,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: db }),
  })
);

//initialize passport
app.use(passport.initialize());
app.use(passport.session());

//import passport config
require('./config/passport');

app.use(userRoutes);


app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
