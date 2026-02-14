const mongoose = require('mongoose');


const productSchema = mongoose.Schema({
    image: Buffer,
     name: String,
     panelcolor: String,
     discount:{
        type: Number,
        default: 0
     },
     bgcolor: String,
     price: Number,
     textcolor: String,
     category: String,
});
module.exports = mongoose.model("product", productSchema);


