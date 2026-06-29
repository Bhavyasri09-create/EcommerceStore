const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const products = [
    {
        id: 1,
        name: "Laptop",
        price: 50000,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
    },
    {
        id: 2,
        name: "Phone",
        price: 20000,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
    },
    {
        id: 3,
        name: "Headphones",
        price: 3000,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 5000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    }
];

app.get("/products", (req, res) => {
    res.json(products);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});