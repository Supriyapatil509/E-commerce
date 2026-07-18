const express = require("express");
const router = express.Router();

const {
    addCart,
    removeCart,
    viewCart
} = require("../controllers/cartcontroller");

// Add Product to Cart
router.post("/addcart", addCart);

// Remove Product from Cart
router.post("/removecart", removeCart);

// View Cart
router.get("/", viewCart);

module.exports = router;