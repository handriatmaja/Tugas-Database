const { all, run, get, db } = require('../config/db');

async function getOrderWithItems(orderId) {
  return all(
    `SELECT
       o.id AS order_id,
       o.customer_name,
       o.customer_email,
       o.order_date,
       o.status,
       oi.id AS order_item_id,
       oi.quantity,
       oi.unit_price,
       p.id AS product_id,
       p.name AS product_name
     FROM orders o
     JOIN order_items oi ON oi.order_id = o.id
     JOIN products p ON p.id = oi.product_id
     WHERE o.id = ?
     ORDER BY oi.id`,
    [orderId]
  );
}

async function createOrderWithItems(order, items) {
  return new Promise((resolve, reject) => {
    db.serialize(async () => {
      try {
        // Basic pre-check: ensure all product_ids exist
        const prodIds = Array.from(new Set(items.map(i => i.product_id)));
        if (prodIds.length === 0) {
          const e = new Error('Order must contain at least one item');
          e.status = 400;
          throw e;
        }

        const placeholders = prodIds.map(() => '?').join(',');
        const rows = await all(`SELECT id, price, stock FROM products WHERE id IN (${placeholders})`, prodIds);
        const foundIds = rows.map(r => r.id);
        const missing = prodIds.filter(id => !foundIds.includes(id));
        if (missing.length) {
          const e = new Error(`Products not found: ${missing.join(',')}`);
          e.status = 400;
          throw e;
        }

        // map products for quick lookup
        const productMap = Object.fromEntries(rows.map(r => [r.id, r]));

        await run('BEGIN');

        const orderResult = await run(
          'INSERT INTO orders (customer_name, customer_email, status) VALUES (?,?,?)',
          [order.customer_name, order.customer_email, order.status || 'PENDING']
        );
        const orderId = orderResult.lastID;

        const createdItems = [];
        for (const item of items) {
          const product = productMap[item.product_id];
          if (!product) {
            const e = new Error(`Product not found: ${item.product_id}`);
            e.status = 400;
            throw e;
          }
          if (product.stock < item.quantity) {
            const e = new Error(`Insufficient stock for product ${item.product_id}`);
            e.status = 400;
            throw e;
          }

          await run('UPDATE products SET stock = stock - ? WHERE id = ?', [item.quantity, item.product_id]);

          const unitPrice = product.price;
          const itemResult = await run(
            'INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES (?,?,?,?)',
            [orderId, item.product_id, item.quantity, unitPrice]
          );
          createdItems.push({ id: itemResult.lastID, product_id: item.product_id, quantity: item.quantity, unit_price: unitPrice });
        }

        await run('COMMIT');
        resolve({ order_id: orderId, items: createdItems });
      } catch (err) {
        try { await run('ROLLBACK'); } catch (e) { /* ignore rollback errors */ }
        reject(err);
      }
    });
  });
}

module.exports = { getOrderWithItems, createOrderWithItems };
