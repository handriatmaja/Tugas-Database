const express = require('express');
const orderController = require('../controllers/orderController');
const validate = require('../middleware/validate');

const router = express.Router();

router.post('/', validate(orderController.orderCreateSchema), orderController.create);
router.get('/:id/details', orderController.details);

module.exports = router;
