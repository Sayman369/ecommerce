import { Routes, Route } from "react-router-dom";
import AuthProvider from "../src/context/AuthContext";
import Header from "../src/components/Header/Header";
import Login from "../src/pages/Login/Login";
import Dashboard from "../src/pages/Dashboard/Dashboard";
import Product from "../src/pages/Product/Product";
import Category from "../src/pages/Category/Category"
import Orders from "../src/pages/Orders/Orders"
import ProtectedRoute from "../src/utils/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <Header />

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <Product />
            </ProtectedRoute>
          }
        />
        <Route
          path="/categories"
          element={
            <ProtectedRoute>
              <Category />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
  );
}

export default App;
