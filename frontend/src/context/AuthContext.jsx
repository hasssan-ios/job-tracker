import { createContext, useEffect, useMemo, useState } from "react";
import api from "../api/axios.js";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("jobTrackerToken"));
  const [loading, setLoading] = useState(true);

  const persistAuth = (authUser, authToken) => {
    setUser(authUser);
    setToken(authToken);
    localStorage.setItem("jobTrackerToken", authToken);
    localStorage.setItem("jobTrackerUser", JSON.stringify(authUser));
  };

  const clearAuth = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("jobTrackerToken");
    localStorage.removeItem("jobTrackerUser");
  };

  const signup = async (payload) => {
    const { data } = await api.post("/auth/signup", payload);
    persistAuth(data.user, data.token);
    return data;
  };

  const login = async (payload) => {
    const { data } = await api.post("/auth/login", payload);
    persistAuth(data.user, data.token);
    return data;
  };

  const logout = () => {
    clearAuth();
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("jobTrackerUser");

    if (!token) {
      setLoading(false);
      return;
    }

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    api
      .get("/auth/me")
      .then(({ data }) => {
        setUser(data.user);
        localStorage.setItem("jobTrackerUser", JSON.stringify(data.user));
      })
      .catch(() => {
        clearAuth();
      })
      .finally(() => {
        setLoading(false);
      });
  }, [token]);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      signup,
      login,
      logout,
      isAuthenticated: Boolean(user && token)
    }),
    [loading, token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
