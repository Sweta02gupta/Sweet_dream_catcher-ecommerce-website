const express = require('express');
const router = express.Router();
const { isSeller } = require('../middleware/isLoggedIn'); // Middleware to check if user is a seller
const Product = require('../models/Product'); // Assuming you have a Product model

// Render the form for adding a product
router.get('/create', isSeller, (req, res) => {
    res.render('seller/createProduct', { success: '' }); // Adjust the view path as needed
});

// Handle form submission
router.post('/create', isSeller, async (req, res) => {
    try {
        const { name, price, discount, bgcolor, panelcolor, textcolor } = req.body;
        const image = req.file; // Assuming multer is handling file upload

        // Save product in the database
        const newProduct = new Product({
            name,
            price,
            discount,
            bgcolor,
            panelcolor,
            textcolor,
            image: image.buffer, // Save image as a buffer (or handle as needed)
        });

        await newProduct.save();
        res.render('seller/createProduct', { success: 'Product added successfully!' });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
