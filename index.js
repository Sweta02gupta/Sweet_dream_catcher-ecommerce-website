const express = require("express");
const router = express.Router();
const isloggedin  = require("../middleware/isLoggedIn");
const productModel = require("../models/product-model");
const userModel = require("../models/user-model");

// Home Page
router.get('/', function(req, res) {
    let error = req.flash("error");
    res.render('index', { error });
});

// Shop Page
router.get('/shop', isloggedin, async (req, res) => {
    let { sortby, category, search } = req.query;

    let sort = {};
    let filter = {};

    // SORTING
    if (sortby === "price_asc") sort = { price: 1 };
    else if (sortby === "price_desc") sort = { price: -1 };
    else if (sortby === "newest") sort = { createdAt: -1 };

    // CATEGORY FILTER
    if (category) filter.category = category;

    // SEARCH FILTER
    if (search && search.trim() !== "") {
        filter.name = { $regex: search, $options: "i" };  // case-insensitive
    }

    const products = await productModel.find(filter).sort(sort);

    res.render("shop", {
        products,
        success: req.flash("success"),
        sortby,
        category,
        search
    });
});


// Cart Page
router.get('/cart', isloggedin, async (req, res) => {
   let user = await userModel.findOne({ email: req.user.email }).populate("cart");

   let grandTotal = 0;
   user.cart.forEach(item => {
     grandTotal += (Number(item.price) - Number(item.discount) + 20);
   });

   res.render('cart', { user, grandTotal });
});

// ✅ Add item (for + button)
router.post('/cart/add', isloggedin, async (req, res) => {
    try {
        const itemId = req.body.itemId;
        let user = await userModel.findOne({ email: req.user.email });
        user.cart.push(itemId);
        await user.save();
        res.redirect('/cart');
    } catch (err) {
        console.log(err);
        res.status(500).send("Error adding item to cart.");
    }
});

// ✅ Remove one quantity (for - button)
router.post('/cart/delete', isloggedin, async (req, res) => {
    try {
        const itemId = req.body.itemId;
        let user = await userModel.findOne({ email: req.user.email });

        let index = user.cart.indexOf(itemId);
        if (index > -1) user.cart.splice(index, 1);

        await user.save();
        res.redirect('/cart');
    } catch (err) {
        console.log(err);
        res.status(500).send("Error removing item from cart.");
    }
});

// Optional existing route (Add from Shop Page)
router.get('/addtocart/:productid', isloggedin, async (req, res) => {
  let user = await userModel.findOne({ email: req.user.email });
  user.cart.push(req.params.productid);
  await user.save();
  req.flash("success", "Added to cart");
  res.redirect("/shop");
});

// Create Product Page
router.get("/create", (req, res) => {
    res.render("createproducts", { success: req.flash("success") });
});

// Logout
router.get("/logout" , isloggedin, function (req, res){
    res.render("shop");
});

module.exports = router;
