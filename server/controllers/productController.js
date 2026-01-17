const Product = require('../models/Product');

exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.seedProducts = async (req, res) => {
    try {
        const sampleProducts = [
            {
                name: "Mechanical Keyboard",
                description: "High quality mechanical keyboard with RGB.",
                price: 120,
                image: "https://via.placeholder.com/300"
            },
            {
                name: "Gaming Mouse",
                description: "Ergonomic gaming mouse with high DPI.",
                price: 60,
                image: "https://via.placeholder.com/300"
            },
            {
                name: "HD Monitor",
                description: "27-inch 144Hz Monitor.",
                price: 300,
                image: "https://via.placeholder.com/300"
            },
            {
                name: "Headphones",
                description: "Noise canceling over-ear headphones.",
                price: 150,
                image: "https://via.placeholder.com/300"
            }
        ];

        await Product.deleteMany({}); // Clear existing
        const savedProducts = await Product.insertMany(sampleProducts);
        res.json(savedProducts);
    } catch (err) {
        res.status(500).json(err);
    }
};
