const express = require("express");
const router = express.Router();
const isloggedin = require("../middleware/isLoggedIn");
const {registerUser, loginUser, logout} = require("../controllers/autoController")

router.get("/", function (req, res){
    res.send("hey it's working");
});

router.get('/register', (req, res) => {
  res.render('register'); // Ensure this corresponds to your register.ejs file
});

// Route to render the login page
router.get('/login', (req, res) => {
  res.render('login'); // Ensure this corresponds to your login.ejs file
});

// Other routes for registration, etc.

router.post("/register", registerUser);
router.post("/login", loginUser)
router.get("/logout", logout);
 
module.exports = router;