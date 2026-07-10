import { createContext, useContext, useState, useEffect } from "react";
import { storage } from "../utils/storage";
import { login as apiLogin, register as apiRegister, getMe } from "../services/authService";
import { toast } from "react-hot-toast";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(storage.getToken());
  const [user, setUser] = useState(storage.getUser());
  const [loading, setLoading] = useState(true);

  // Initialize and check session
  useEffect(() => {
    async function checkSession() {
      const savedToken = storage.getToken();
      if (savedToken) {
        try {
          const userData = await getMe();
          setUser(userData);
          storage.setUser(userData);
        } catch (error) {
          console.error("Session restoration failed:", error);
          logout();
        }
      }
      setLoading(false);
    }
    checkSession();
  }, [token]);

  async function login(email, password) {
    setLoading(true);
    try {
      const data = await apiLogin(email, password);
      storage.setToken(data.access_token);
      setToken(data.access_token);
      
      const userData = await getMe();
      storage.setUser(userData);
      setUser(userData);
      
      toast.success("Successfully logged in!");
      return true;
    } catch (error) {
      const message = error.response?.data?.detail || "Invalid email or password";
      toast.error(message);
      throw error;
    } finally {
      setLoading(false);
    }
  }

  async function register(username, email, password) {
    setLoading(true);
    try {
      await apiRegister(username, email, password);
      toast.success("Registration successful! Logging you in...");
      // Auto login after registration
      return await login(email, password);
    } catch (error) {
      const message = error.response?.data?.detail || "Registration failed. Try again.";
      toast.error(message);
      throw error;
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    storage.clear();
    setToken(null);
    setUser(null);
    toast.success("Logged out successfully.");
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
