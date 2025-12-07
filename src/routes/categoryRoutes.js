const express = require('express');
const validate = require('../middleware/validate');
const categoryController = require('../controllers/categoryController');

const router = express.Router();

router.get('/', categoryController.list);
router.get('/:id', categoryController.detail);
router.post('/', validate(categoryController.categorySchema), categoryController.create);
router.put('/:id', validate(categoryController.categorySchema), categoryController.update);
router.delete('/:id', categoryController.remove);

module.exports = router;
