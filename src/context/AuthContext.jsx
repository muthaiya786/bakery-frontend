import { createContext, useState, useEffect } from 'react';
import api from '../utils/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const res = await api.get('/user/profile');
          setUser(res.data);
          fetchOrders();
        } catch (error) {
          console.error("Failed to load user", error);
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch (error) {
      console.error("Failed to fetch orders", error);
    }
  };

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
      fetchOrders();
      return true;
    } catch (error) {
      console.error("Login Error", error);
      return false;
    }
  };

  const signup = async (username, email, password) => {
    try {
      const res = await api.post('/auth/register', { username, email, password });
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
      return true;
    } catch (error) {
      console.error("Signup Error", error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setOrders([]);
  };

  const updateProfile = async (data) => {
    try {
      const res = await api.put('/user/profile', data);
      setUser(res.data);
      return true;
    } catch (error) {
      console.error("Update Profile Error", error);
      return false;
    }
  };

  const addOrder = async (orderData) => {
    try {
      const res = await api.post('/orders', orderData);
      setOrders([res.data, ...orders]);
      return true;
    } catch (error) {
      console.error("Add Order Error", error);
      return false;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateProfile, orders, addOrder, fetchOrders }}>
      {children}
    </AuthContext.Provider>
  );
};
