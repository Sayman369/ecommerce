import { useEffect, useState } from "react";
import api from "../api/axios";
import { AuthContext } from "./useAuth";

const getIdFromJwt = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.id;
  } catch (e) {
    return e;
  }
};

function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem("user");

      if (storedToken) {
        setToken(storedToken);
        const userId = getIdFromJwt(storedToken);

        if (userId) {
          try {
            const { data } = await api.get("/api/profile");

            setUser({
              id: userId,
              name: data.customer.name,
              role: data.customer.role,
            });
          } catch (err) {
            console.error("Failed to restore user profile:", err);
          }
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/api/auth/login", { email, password });

    localStorage.setItem("user", data.token);
    setToken(data.token);

    const userId = getIdFromJwt(data.token);

    try {
      const profileResponse = await api.get("/api/profile");
      const profileData = profileResponse.data;

      const userData = {
        id: userId,
        name: profileData.customer.name,
        role: profileData.customer.role,
      };

      setUser(userData);
      return userData;
    } catch (e) {
      console.error(e);
      localStorage.removeItem("user");
      setToken(null);
      setUser(null);
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  const value = {
    token,
    user,
    isAuthenticated: !!token,
    loading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
