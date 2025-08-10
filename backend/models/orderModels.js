// orderModels.js
const db = require("../utils/db");

const Order = {
  // Orders টেবিলে ইনসার্ট
  create: (id, customer, total, cb) => {
    const query = `
      INSERT INTO orders (id, name, email, address, phone, total, status)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(
      query,
      [
        id,
        customer.name,
        customer.email,
        customer.address,
        customer.phone,
        total,
        "pending",
      ],
      cb
    );
  },

  // Order items টেবিলে ইনসার্ট
  createOrderItems: (orderId, items, cb) => {
    const values = items.map((item) => [
      orderId,
      item.id,
      item.title,
      item.price,
      item.quantity,
      item.selectedSize || null,
      "pending",
    ]);

    const query = `
      INSERT INTO order_items (order_id, product_id, title, price, quantity, size, status)
      VALUES ?
    `;
    db.query(query, [values], cb);
  },

  // orders ও order_items একসাথে দেখার জন্য JOIN
  getAllWithItems: (cb) => {
    const query = `
      SELECT 
        o.id as order_id,
        o.name, o.email, o.address, o.phone, o.total,
        oi.product_id, oi.title, oi.price, oi.quantity, oi.size, oi.status
      FROM orders o
      JOIN order_items oi ON o.id = oi.order_id
      ORDER BY o.id DESC
    `;
    db.query(query, cb);
  },
  updateStatus: (orderId, status, cb) => {
    const query1 = `UPDATE orders SET status = ? WHERE id = ?`;
    const query2 = `UPDATE order_items SET status = ? WHERE order_id = ?`;
  
    db.query(query1, [status, orderId], (err1, result1) => {
      if (err1) return cb(err1);
  
      db.query(query2, [status, orderId], (err2, result2) => {
        if (err2) return cb(err2);
  
        // সব কিছু ঠিকঠাক হলে একবারই callback কল হবে
        cb(null, { orders: result1, items: result2 });
      });
    });
  },
  
  deleteOrder: (orderId, cb) => {
    const query1 = `DELETE FROM orders WHERE id = ?`;
    const query2 = `DELETE FROM order_items WHERE order_id = ?`;
  
    db.query(query1, [orderId], (err1, result1) => {
      if (err1) return cb(err1);
  
      db.query(query2, [orderId], (err2, result2) => {
        if (err2) return cb(err2);
  
        // সব কিছু ঠিকঠাক হলে একবারই callback কল হবে
        cb(null, { orders: result1, items: result2 });
      });
    });
  },
  
  
};

module.exports = Order;
