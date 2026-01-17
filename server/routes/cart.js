const router = require('express').Router();
const cartController = require('../controllers/cartController');

router.get('/:userId', cartController.getCartByUserId);
router.post('/add', cartController.addToCart);

module.exports = router;
