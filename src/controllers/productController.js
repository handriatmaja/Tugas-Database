const Joi = require('joi');
const Product = require('../models/productModel');

const productSchema = Joi.object({
  name: Joi.string().min(2).max(150).required(),
  description: Joi.string().allow('', null),
  price: Joi.number().positive().required(),
  stock: Joi.number().integer().min(0).required(),
  category_id: Joi.number().integer().allow(null),
});

async function list(req, res, next) {
  try {
    const page = parseInt(req.query.page || '1', 10);
    const limit = parseInt(req.query.limit || '10', 10);
    const { search, category_id, min_price, max_price, sort_by, sort_dir } = req.query;
    const products = await Product.getAll({
      page,
      limit,
      search,
      category_id,
      min_price: min_price ? Number(min_price) : undefined,
      max_price: max_price ? Number(max_price) : undefined,
      sort_by,
      sort_dir,
    });
    res.json({ success: true, data: products });
  } catch (err) {
    next(err);
  }
}

async function detail(req, res, next) {
  try {
    const product = await Product.getById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const product = await Product.update(req.params.id, req.body);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    await Product.remove(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
 
module.exports = { productSchema, list, detail, create, update, remove };
