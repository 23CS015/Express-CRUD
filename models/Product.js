const mongoose = require('mongoose')

const ProductSchema = new mongoose.Schema({
    pname : String,
    pdetails :String,
    pprice : String
})

var ProductModel = new mongoose.model('product', ProductSchema);

module.exports = ProductModel;