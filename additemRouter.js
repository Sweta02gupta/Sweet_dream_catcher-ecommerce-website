// Assuming `app` is your Express app
app.post('/cart/add', (req, res) => {
    const itemId = req.body.itemId;
    const userId = req.user.id; // or however you access the current user

    // Fetch the item and add it to the user's cart in the database
    addToCart(userId, itemId).then(() => {
        res.redirect('/cart'); // Redirect back to the cart page
    }).catch(err => {
        console.error(err);
        res.status(500).send("Error adding item to cart.");
    });
});
