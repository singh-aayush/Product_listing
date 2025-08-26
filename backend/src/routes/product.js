const express = require('express');
const router = express.Router();
const product = require('../controller/productListController')
const verifyToken = require('../middleware/auth')

router.get('/findProduct', verifyToken, product.getProduct)
router.post('/addProduct', verifyToken, product.createProduct)
router.get('/findProduct/:id', verifyToken, product.getProductById)

// router.post('/login', userCont.login)

module.exports = router;