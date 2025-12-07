const Joi = require('joi');
const Order = require('../models/orderModel');

const orderCreateSchema = Joi.object({
  customer_name: Joi.string().min(2).required(),
  customer_email: Joi.string().email().required(),
  status: Joi.string().valid('PENDING', 'COMPLETED', 'CANCELLED').optional(),
  items: Joi.array()
    .items(
      Joi.object({
        product_id: Joi.number().integer().required(),
        quantity: Joi.number().integer().min(1).required(),
      })
    )
    .min(1)
    .required(),
});

async function details(req, res, next) {
  try {
    const rows = await Order.getOrderWithItems(req.params.id);
    if (!rows || rows.length === 0) return res.status(404).json({ success: false, message: 'Order not found' });
    const header = {
      order_id: rows[0].order_id,
      customer_name: rows[0].customer_name,
      customer_email: rows[0].customer_email,
      order_date: rows[0].order_date,
      status: rows[0].status,
    };
    const items = rows.map(r => ({
      order_item_id: r.order_item_id,
      product_id: r.product_id,
      product_name: r.product_name,
      quantity: r.quantity,
      unit_price: r.unit_price,
    }));
    res.json({ success: true, data: { ...header, items } });
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
  try {
    const { customer_name, customer_email, status, items } = req.body;
    const result = await Order.createOrderWithItems({ customer_name, customer_email, status }, items);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

module.exports = { details, create, orderCreateSchema };
