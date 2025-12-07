const express = require('express');
const validate = require('../middleware/validate');
const productController = require('../controllers/productController');

const router = express.Router();

router.get('/', productController.list);
router.get('/:id', productController.detail);
router.post('/', validate(productController.productSchema), productController.create);
router.put('/:id', validate(productController.productSchema), productController.update);
router.delete('/:id', productController.remove);

module.exports = router;
