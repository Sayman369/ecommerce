import { useState, useEffect, useMemo, useCallback } from "react";
import DataTable from "react-data-table-component";
import api from "../../api/axios";
import Header from "../../components/Header/Header";
import "./Orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");

  const allowedTransitions = {
    pending: ["confirmed", "cancelled"],
    confirmed: ["shipped", "cancelled"],
    shipped: ["delivered"],
    delivered: [],
    cancelled: [],
  };

  const fetchOrders = useCallback(async () => {
    try {
      const response = await api.get("/api/orders");
      const fetchedOrders = response.data.orders;
      setOrders(fetchedOrders);

      setSelectedOrder((prevSelected) => {
        if (!prevSelected) return null;
        return (
          fetchedOrders.find((o) => o._id === prevSelected._id) || prevSelected
        );
      });
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  }, []);

  useEffect(() => {
    const fetchData = () => {
      fetchOrders();
    };

    fetchData();
  }, [fetchOrders]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await api.put(`/api/orders/${orderId}/status`, { status: newStatus });
      await fetchOrders();
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  const filteredOrders = useMemo(() => {
    if (statusFilter === "All") return orders;
    return orders.filter(
      (order) => order.status?.toLowerCase() === statusFilter.toLowerCase(),
    );
  }, [orders, statusFilter]);

  const getTransitions = (status) => {
    if (!status) return [];
    const key = status.toLowerCase();
    return allowedTransitions[key] || [];
  };

  const columns = [
    {
      name: "Order ID",
      selector: (row) => row._id.substring(row._id.length - 8).toUpperCase(),
      sortable: true,
      width: "110px",
    },
    {
      name: "Customer",
      selector: (row) => row.customer.name,
      sortable: true,
    },
    {
      name: "Date",
      selector: (row) => new Date(row.createdAt).toLocaleDateString(),
      sortable: true,
      width: "110px",
    },
    {
      name: "Total",
      selector: (row) => `$${row.totalPrice.toFixed(2)}`,
      sortable: true,
      width: "120px",
    },
    {
      name: "Status",
      selector: (row) => row.status,
      sortable: true,
      cell: (row) => (
        <span className={`status-badge status-${row.status?.toLowerCase()}`}>
          {row.status}
        </span>
      ),
      width: "130px",
    },
  ];

  return (
    <>
      <Header />
      <div className="orders-management-container">
        <div className="orders-header">
          <h1>Orders Directory</h1>

          <div className="filter-group">
            {[
              "All",
              "Pending",
              "Confirmed",
              "Shipped",
              "Delivered",
              "Cancelled",
            ].map((status) => (
              <button
                key={status}
                className={`filter-tab-btn ${
                  statusFilter.toLowerCase() === status.toLowerCase()
                    ? "active-tab"
                    : ""
                }`}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="orders-layout-grid">
          <div className="orders-list-card">
            <DataTable
              columns={columns}
              data={filteredOrders}
              keyField="_id"
              pagination
              paginationPerPage={10}
              paginationRowsPerPageOptions={[10, 20, 30]}
              onRowClicked={(row) => setSelectedOrder(row)}
              highlightOnHover
              pointerOnHover
              noDataComponent={
                <div className="no-data-cell">No matching orders found</div>
              }
            />
          </div>

          <div className="order-details-card">
            {selectedOrder ? (
              <div className="detail-view">
                <div className="detail-header">
                  <div>
                    <h3>
                      Order ID: #
                      {selectedOrder._id
                        .substring(selectedOrder._id.length - 8)
                        .toUpperCase()}
                    </h3>
                    <p className="detail-date">
                      Placed on{" "}
                      {new Date(selectedOrder.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <span
                    className={`status-badge status-${selectedOrder.status?.toLowerCase()}`}
                  >
                    {selectedOrder.status}
                  </span>
                </div>

                <hr className="divider" />

                <div className="status-update-section">
                  <label>Change Order Status</label>
                  {getTransitions(selectedOrder.status).length > 0 ? (
                    <select
                      value={selectedOrder.status?.toLowerCase()}
                      onChange={(e) =>
                        handleStatusChange(selectedOrder._id, e.target.value)
                      }
                      className="status-dropdown"
                    >
                      <option
                        value={selectedOrder.status?.toLowerCase()}
                        disabled
                      >
                        {selectedOrder.status} (Current)
                      </option>
                      {getTransitions(selectedOrder.status).map(
                        (nextStatus) => (
                          <option key={nextStatus} value={nextStatus}>
                            Transition to: {nextStatus}
                          </option>
                        ),
                      )}
                    </select>
                  ) : (
                    <p className="status-locked-text">
                      Order status is locked at{" "}
                      <strong>
                        {selectedOrder.status}
                      </strong>
                      .
                    </p>
                  )}
                </div>

                <hr className="divider" />

                <div className="detail-section">
                  <h4>Customer Information</h4>
                  <p>
                    <strong>Name:</strong>{" "}
                    {selectedOrder.customer.name}
                  </p>
                  <p>
                    <strong>Email:</strong>{" "}
                    {selectedOrder.customer.email}
                  </p>
                  <p>
                    <strong>Payment Status:</strong>{" "}
                    <span
                      className={`payment-badge ${
                        selectedOrder.payment.status?.toLowerCase() || "unpaid"
                      }`}
                    >
                      {selectedOrder.payment.status || "Unpaid"}
                    </span>
                  </p>
                </div>

                <hr className="divider" />

                <div className="detail-section">
                  <h4>Shipping Address</h4>
                  {selectedOrder.shippingAddress ? (
                    <p className="address-box">
                      {selectedOrder.shippingAddress}
                    </p>
                  ) : (
                    <p className="address-box italic">
                      No shipping details logged.
                    </p>
                  )}
                </div>

                <hr className="divider" />

                <div className="detail-section">
                  <h4>Order Items ({selectedOrder.items?.length || 0})</h4>
                  <ul className="items-list">
                    {selectedOrder.items?.map((item, idx) => (
                      <li key={item._id || idx} className="item-row">
                        <span className="item-qty">{item.quantity}x</span>
                        <div className="item-name-desc">
                          <span className="item-title">
                            {item.product.name}
                          </span>
                        </div>
                        <span className="item-price">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="detail-total-row">
                    <span>Total Amount Charged:</span>
                    <strong>${selectedOrder.totalPrice.toFixed(2)}</strong>
                  </div>
                </div>
              </div>
            ) : (
              <div className="no-order-selected">
                <p>
                  Select an order from the list on the left to review shipping
                  addresses, purchase items, and update fulfilment statuses.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Orders;
