const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owners-model");

// Check if the environment is in development
if (process.env.NODE_ENV === "development") {
  router.post("/create", async function (req, res) {
    try {
      // Find all owners
      let owners = await ownerModel.find();
      
      // If owners already exist, return a 503 response
      if (owners.length > 0) {
        return res.status(504).send("You don't have permission to create a new owner.");
      }

      // Destructure request body to get owner details
      let { fullname, email, password } = req.body;

      // Create new owner
      let createdOwner = await ownerModel.create({
        fullname,
        email,
        password,
      });

      // Respond with status 201 and created owner data
      return res.status(201).send(createdOwner);

    } catch (error) {
      // Handle any errors
      return res.status(500).send("Server error: " + error.message);
    }
  });
}

// Test route to check if the router is working admin
router.get("/admin", function (req, res) {
  let success = req.flash("success");
  res.render("createproducts", {success});
});

module.exports = router;
