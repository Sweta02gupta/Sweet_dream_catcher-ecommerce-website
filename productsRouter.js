const express = require("express");
const router = express.Router();
const upload = require("../config/multer-config");
const productModel = require("../models/product-model")
router.get("/create", (req, res) => {
  res.render("createproducts", { success: req.flash("success") });
});
router.post("/create", upload.single("image"), async function (req, res){
 try{
   let  { name, panelcolor, discount, bgcolor, price, textcolor} = req.body;
  let product = await productModel.create({
    image: req.file.buffer,
    name,
    price,
    discount,
    bgcolor,
    panelcolor,
    textcolor,
   
  });
  req.flash("success", "Product created successfully");
  res.redirect("/owners/admin");
}catch(err){
    res.send(err.message);
}
});

module.exports = router;