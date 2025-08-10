// orderCrontroller.js
const Order = require("../models/orderModels");
const { v4: uuidv4 } = require("uuid");

exports.addOrder = (req, res) => {
  const orderId = uuidv4();
  const { customer, items, total } = req.body;

  const customerData = {
    name: customer.name,
    email: customer.email,
    address: customer.address,
    phone: customer.phone,
  };

  // Step 1: Create order
  Order.create(orderId, customerData, total, (err, result) => {
    if (err) {
      console.error("Error inserting order:", err);
      return res.status(500).json({ message: "Failed to add order" });
    }

    // Step 2: Insert order items
    Order.createOrderItems(orderId, items, (err2, result2) => {
      if (err2) {
        console.error("Error inserting order items:", err2);
        return res.status(500).json({ message: "Order created but failed to save items" });
      }

      res.status(201).json({ message: "Order placed successfully", orderId });
    });
  });
};

exports.getAllOrders = (req, res) => {
  Order.getAllWithItems((err, orders) => {
    if (err) {
      console.error("Error fetching orders:", err);
      return res.status(500).json({ message: "Failed to fetch orders" });
    }
    res.status(200).json({ orders });
  });
};

exports.updateOrderStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  Order.updateStatus(id, status, (err, result) => {
    if (err) {
      console.error("Status update failed:", err);
      return res.status(500).json({ message: "Failed to update status" });
    }
    console.log("Status updated success");
    res.status(200).json({ message: "Status updated successfully" });
  });
};

exports.deleteOrder = (req, res) => {
  const { id } = req.params;

  Order.deleteOrder(id, (err, result) => {
    if (err) {
      console.error("Error deleting order:", err);
      return res.status(500).json({ message: "Failed to delete order" });
    }
    console.log("Order deleted successfully");
    res.status(200).json({ message: "Order deleted successfully" });
  });
};

 












