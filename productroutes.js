const express = require("express");
const router = express.Router();

const {
    addProduct,
    getProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/productcontroller");

// Add Product
router.post("/addproduct", addProduct);

// Get All Products
router.get("/getproduct", getProduct);

// Update Product
router.put("/updateproduct/:id", updateProduct);

// Delete Product
router.delete("/deleteproduct/:id", deleteProduct);

module.exports = router;