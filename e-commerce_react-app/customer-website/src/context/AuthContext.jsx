import { useEffect, useState } from "react";
import api from "../api/axios";
import { AuthContext } from "./useAuth";

function AuthProvider({ children }) {
  const [token, setToken] = useState(null);

  useEffect(() => {
    const fetchToken = () => {
      const storedToken = localStorage.getItem("user");
      if (storedToken) {
        setToken(storedToken);
      }
    };

    fetchToken();
  }, []);

  const persist = (data) => {
    localStorage.setItem("user", data.token);
    setToken(data.token);
  };

  const login = async (email, password) => {
    const { data } = await api.post("/api/auth/login", { email, password });
    persist(data);
    return data.customer;
  };

  const register = async (payload) => {
    const { data } = await api.post("/api/auth/register", payload);
    persist(data);
    return data.customer;
  };

  const logout = () => {
    localStorage.removeItem("user");
    setToken(null);
  };

  const value = {
    token,
    isAuthenticated: !!token,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
