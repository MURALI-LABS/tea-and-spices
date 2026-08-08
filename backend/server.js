require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const { initDB } = require("./models/initDB");
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const customerRoutes = require("./routes/customerRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files (product images) from the backend's public folder.
// Product rows store image paths like "/images/products/assam-tea.jpg",
// which resolve to backend/public/images/products/assam-tea.jpg here.
app.use(express.static(path.join(__dirname, "public")));
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/customers", customerRoutes);

initDB();

app.get("/", (req,res)=>{
    res.send("🌿 Leafy Backend Running");
});

const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{
    console.log(`🚀 Server running on ${PORT}`);
});