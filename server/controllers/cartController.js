const Cart = require('../models/Cart');

exports.getCartByUserId = async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.params.userId }).populate('products.productId');
        if (!cart) return res.json({ products: [] });
        res.json(cart);
    } catch (err) {
        res.status(500).json(err);
    }
};

exports.addToCart = async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body;

        let cart = await Cart.findOne({ userId });

        if (cart) {
            // Cart exists, update it
            const itemIndex = cart.products.findIndex(p => p.productId == productId);

            if (itemIndex > -1) {
                // Product exists in cart, update quantity
                let productItem = cart.products[itemIndex];
                productItem.quantity += quantity || 1;
                cart.products[itemIndex] = productItem;
            } else {
                // Product does not exist in cart, add new item
                cart.products.push({ productId, quantity: quantity || 1 });
            }
            cart = await cart.save();
            return res.status(201).json(cart);
        } else {
            // No cart for user, create new cart
            const newCart = await Cart.create({
                userId,
                products: [{ productId, quantity: quantity || 1 }]
            });
            return res.status(201).json(newCart);
        }
    } catch (err) {
        res.status(500).json(err);
    }
};
