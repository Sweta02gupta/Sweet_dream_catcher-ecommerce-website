const express = require ("express");
const app = express();
const cookieParser = require("cookie-parser");
const path = require("path");

const expressSession = require("express-session");
const flash = require("connect-flash");

const jwt  = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const usermodel = require("./models/user-model");
const productmodel = require("./models/product-model");
const db  = require("./config/mongoose-connection");

const ownersRouter = require("./routes/ownersRouter");
const userRouter = require("./routes/userRouter");
const productsRouter = require("./routes/productsRouter");
const indexRouter = require("./routes/index");


require("dotenv").config();

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use(
    expressSession({
        resave: false,
        saveUninitialized: false,
        secret: process.env.EXPRESS_SESSION_SECRET,
    })
);
 
app.use(flash());
app.use(express.static(path.join(__dirname, "public")));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));




app.get('/', (req, res) => {
    res.render('index');  // Render the index.ejs file
});

app.use("/", indexRouter)
app.use("/owners", ownersRouter);
app.use("/users", userRouter );
app.use("/products", productsRouter );
app.listen(3000);