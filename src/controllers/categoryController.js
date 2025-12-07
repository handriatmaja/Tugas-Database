const Joi = require('joi');
const Category = require('../models/categoryModel');

const categorySchema = Joi.object({
  name: Joi.string().min(1).max(100).required(),
  description: Joi.string().allow('', null),
});

async function list(req, res, next) {
  try {
    const cats = await Category.getAll();
    res.json({ success: true, data: cats });
  } catch (err) {
    next(err);
  }
}

async function detail(req, res, next) {
  try {
    const cat = await Category.getById(req.params.id);
    if (!cat) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, data: cat });
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const cat = await Category.create(req.body);
    res.status(201).json({ success: true, data: cat });
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const cat = await Category.update(req.params.id, req.body);
    if (!cat) return res.status(404).json({ success: false, message: 'Category not found' });
    res.json({ success: true, data: cat });
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    await Category.remove(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = { categorySchema, list, detail, create, update, remove };
