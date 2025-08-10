import React, { useEffect, useState } from "react";
import api from "../axios";
const OrderList = () => {
  const [orderList, setOrderList] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get("/orders/all");
        const rawOrders = response.data.orders;

        const grouped = rawOrders.reduce((acc, row) => {
          const orderId = row.order_id;

          if (!acc[orderId]) {
            acc[orderId] = {
              orderId,
              customer: {
                name: row.name,
                email: row.email,
                address: row.address,
                phone: row.phone,
              },
              total: row.total,
              items: [],
              status: row.status,
            };
          }

          acc[orderId].items.push({
            productId: row.product_id,
            title: row.title,
            price: row.price,
            quantity: row.quantity,
            size: row.size,
          });

          return acc;
        }, {});

        setOrderList(Object.values(grouped));
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    fetchOrders();
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      await api.put(`/orders/${id}/status`, {
        status: newStatus,
      });
      // Local state update
      setOrderList((prev) =>
        prev.map((order) =>
          order.orderId === id ? { ...order, status: newStatus } : order
        )
      );
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const deleteOrder = async (id) => {
    try {
      await api.delete(`/orders/${id}`);
      // Local state update
      setOrderList((prev) => prev.filter((order) => order.orderId !== id));
    } catch (err) {
      console.error("Error deleting order:", err);
    }
  };

  return (
    <div className="div pt-5">
      <h1 className="secondary">🛒 Order List</h1>

      {orderList.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Address</th>
                <th>Phone</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orderList.map((order) => (
                <tr key={order.orderId}>
                  <td data-label="Order ID">{order.orderId}</td>
                  <td data-label="Customer">
                    {order.customer.name}
                    <br />
                    <small>{order.customer.email}</small>
                  </td>
                  <td data-label="Address">{order.customer.address}</td>
                  <td data-label="Phone">{order.customer.phone}</td>
                  <td data-label="Items">
                    {order.items.map((item, index) => (
                      <div key={index}>
                        {item.title} × {item.quantity}{" "}
                        {item.size ? `(${item.size})` : ""}
                      </div>
                    ))}
                  </td>
                  <td data-label="Total">৳ {Number(order.total).toFixed(2)}</td>
                  <td data-label="Status">
                    <span
                      className={
                        order.status === "done"
                          ? "secondary"
                          : order.status === "cancel"
                          ? "danger"
                          : "pending"
                      }
                      style={{
                        fontWeight: "bold",
                        textTransform: "capitalize",
                      }}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td data-label="Actions">
                    {order.status !== "done" && order.status !== "cancel" && (
                      <button
                        className="button secondary"
                        onClick={() => updateStatus(order.orderId, "done")}
                      >
                        Done
                      </button>
                    )}
                    {order.status !== "done" && order.status !== "cancel" && (
                      <button
                        className="button"
                        onClick={() => updateStatus(order.orderId, "cancel")}
                      >
                        Cancel
                      </button>
                    )}

                    <button
                      className="button danger"
                      onClick={() => deleteOrder(order.orderId)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default OrderList;
