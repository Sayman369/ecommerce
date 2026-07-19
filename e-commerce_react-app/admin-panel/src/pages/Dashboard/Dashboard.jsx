import { useEffect, useState } from "react";
import api from "../../api/axios";
import Header from "../../components/Header/Header";
import "./Dashboard.css";

function Dashboard() {
  const [productsCount, setProductsCount] = useState(0);
  const [categoriesCount, setCategoriesCount] = useState(0);
  const [ordersCount, setOrdersCount] = useState(0);
  const [pendingOrdersCount, setPendingOrdersCount] = useState(0);

  useEffect(() => {
    const fetchCardsData = async () => {
      try {
        const productsResponse = await api.get("/api/products");

        const categoriesResponse = await api.get("/api/categories");

        const ordersResponse = await api.get("/api/orders");

        const allOrders = ordersResponse.data.orders;
        setProductsCount(productsResponse.data.products.length);
        setCategoriesCount(categoriesResponse.data.categories.length);
        setOrdersCount(allOrders.length);
        const pendingOrders = allOrders.filter((order) => order.status === "pending");
        setPendingOrdersCount(pendingOrders.length);
      } catch (error) {
        console.error("Error occurred while fetching data:", error);
      }
    };

    fetchCardsData();
  }, []);

  return (
    <>
      <Header />
      <div className="dashboard-container">
        <h1 className="dashboard-title">Dashboard Overview</h1>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <span className="dashboard-card-text">Total Products</span>
            <span className="dashboard-card-data">{productsCount}</span>
          </div>

          <div className="dashboard-card">
            <span className="dashboard-card-text">Total Categories</span>
            <span className="dashboard-card-data">{categoriesCount}</span>
          </div>

          <div className="dashboard-card">
            <span className="dashboard-card-text">Total Orders</span>
            <span className="dashboard-card-data">{ordersCount}</span>
          </div>

          <div className="dashboard-card">
            <span className="dashboard-card-text">Pending Orders</span>
            <span className="dashboard-card-data">{pendingOrdersCount}</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
