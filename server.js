const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authroutes");
const productRoutes = require("./routes/productroutes");
const cartRoutes = require("./routes/cartroutes");

// Load environment variables
dotenv.config();

// Connect Database
connectDB();

// Create Express App
const app = express();

// Middleware
app.use(express.json());

// Welcome Route
app.get("/", (req, res) => {
    res.send("Welcome to Ecommerce Backend API");
});

// Routes
app.use("/api", authRoutes);
app.use("/api/admin", productRoutes);
app.use("/api/product", cartRoutes);

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});