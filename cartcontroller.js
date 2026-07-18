const User = require("../models/user");
const Product = require("../models/product");

// Add Product to Cart
const addCart = async (req, res) => {
    try {

        const { userId, productId, quantity } = req.body;

        // Check if userId and productId are provided
        if (!userId || !productId) {
            return res.status(400).json({
                message: "User ID and Product ID are required"
            });
        }

        // Find User
        const user = await User.findById(userId).populate("cart.product");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Find Product
        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Check if product already exists in cart
        const cartItem = user.cart.find(
            (item) => item.product._id.toString() === productId
        );

        if (cartItem) {
            cartItem.quantity += quantity;
        } else {
            user.cart.push({
                product: productId,
                quantity: quantity
            });
        }

        // Save User
        await user.save();

        res.status(201).json({
            message: "Product added to cart",
            cart: user.cart
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error",
            error: error.message
        });

    }
};

// Remove Product from Cart
const removeCart = async (req, res) => {

    try {

        const { userId, productId } = req.body;

        // Validate input
        if (!userId || !productId) {
            return res.status(400).json({
                message: "User ID and Product ID are required"
            });
        }

        // Find User
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Remove product from cart
        user.cart = user.cart.filter(
            (item) => item.product.toString() !== productId
        );

        // Save User
        await user.save();

        res.status(201).json({
            message: "Product removed from cart",
            cart: user.cart
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error",
            error: error.message
        });

    }

};

// View Cart
const viewCart = async (req, res) => {

    try {

        const { userId } = req.query;

        // Find User and Populate Product Details
        const user = await User.findById(userId).populate("cart.product");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            cart: user.cart
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error",
            error: error.message
        });

    }

};

module.exports = {
    addCart,
    removeCart,
    viewCart
};