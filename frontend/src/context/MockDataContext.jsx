import React, { createContext, useEffect, useState } from 'react';
import { authService, farmerService, buyerService, adminService, generalService } from '../services/apiServices';
import { getLocalAuth, clearLocalAuth, setLocalAuth } from '../utils/authStorage';

const MOCK_CROPS = [
  { id: '1', name: 'Premium Basmati Rice', quantity: '50', unit: 'quintal', price: '3200', location: 'Punjab', farmerId: 'f1', farmerName: 'Ramesh Singh', deliveryType: 'Platform Delivery' },
  { id: '2', name: 'Organic Wheat', quantity: '100', unit: 'quintal', price: '2100', location: 'Haryana', farmerId: 'f2', farmerName: 'Suresh Kumar', deliveryType: 'Self Delivery' },
  { id: '3', name: 'Fresh Potatoes', quantity: '500', unit: 'kg', price: '15', location: 'UP', farmerId: 'f1', farmerName: 'Ramesh Singh', deliveryType: 'Platform Delivery' },
  { id: '4', name: 'Onion export quality', quantity: '300', unit: 'kg', price: '25', location: 'Maharashtra', farmerId: 'f3', farmerName: 'Amol Patil', deliveryType: 'Self Delivery' },
];

export const MockDataContext = createContext();

const normalizeCrop = (crop) => ({
  ...crop,
  id: String(crop?.id || crop?._id || ''),
  farmerId: String(crop?.farmerId || ''),
});

const normalizeOrder = (order) => ({
  ...order,
  id: String(order?.id || order?._id || ''),
  cropId: String(order?.cropId || ''),
  farmerId: String(order?.farmerId || ''),
  buyerId: String(order?.buyerId || ''),
});

const normalizeUser = (user) => ({
  ...user,
  id: String(user?.id || user?._id || ''),
});

export const MockDataProvider = ({ children }) => {
  const [crops, setCrops] = useState(MOCK_CROPS);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [userRole, setUserRole] = useState('guest');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const syncUserFromStorage = () => {
    const auth = getLocalAuth();
    if (!auth) {
      setUserRole('guest');
      setUser(null);
      return;
    }

    setUserRole(auth.user?.role || 'guest');
    setUser(auth.user ? normalizeUser(auth.user) : null);
  };

  const fetchCrops = async () => {
    try {
      setLoading(true);
      const data = await generalService.getCrops();
      if (Array.isArray(data)) {
        setCrops(data.map(normalizeCrop));
      }
      setError(null);
    } catch (err) {
      setError(err);
      console.warn('[MockDataContext] getCrops failed, using fallback', err);
      setCrops(MOCK_CROPS);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async (roleOverride) => {
    const effectiveRole = roleOverride || userRole;

    if (effectiveRole === 'farmer') {
      try {
        const data = await farmerService.getFarmerOrders();
        setOrders(Array.isArray(data) ? data.map(normalizeOrder) : []);
      } catch (err) {
        console.warn('[MockDataContext] getFarmerOrders failed', err);
      }
      return;
    }

    if (effectiveRole === 'buyer') {
      try {
        const data = await buyerService.getMyOrders();
        setOrders(Array.isArray(data) ? data.map(normalizeOrder) : []);
      } catch (err) {
        console.warn('[MockDataContext] getMyOrders failed', err);
      }
      return;
    }

    if (effectiveRole === 'admin') {
      try {
        const data = await adminService.getAllOrders();
        setOrders(Array.isArray(data) ? data.map(normalizeOrder) : []);
      } catch (err) {
        console.warn('[MockDataContext] getAllOrders failed', err);
      }
      return;
    }

    setOrders([]);
  };

  const fetchAdminUsers = async (roleOverride) => {
    const effectiveRole = roleOverride || userRole;

    if (effectiveRole !== 'admin') {
      setUsers([]);
      return;
    }

    try {
      const data = await adminService.getUsers();
      setUsers(Array.isArray(data) ? data.map(normalizeUser) : []);
    } catch (err) {
      console.warn('[MockDataContext] getUsers failed', err);
      setUsers([]);
    }
  };

  useEffect(() => {
    syncUserFromStorage();
    fetchCrops();
  }, []);

  useEffect(() => {
    if (userRole !== 'guest') {
      fetchOrders();
      fetchAdminUsers();
    } else {
      setOrders([]);
      setUsers([]);
    }
  }, [userRole]);

  const login = async (role, credentials = { email: 'demo@user.com', password: 'password' }) => {
    try {
      setLoading(true);
      const data = await authService.login(role, credentials);
      setLocalAuth({ accessToken: data.accessToken, refreshToken: data.refreshToken, user: data.user });
      setUserRole(data.user?.role || role);
      setUser(normalizeUser(data.user));
      await fetchCrops();
      await fetchOrders(data.user?.role || role);
      await fetchAdminUsers(data.user?.role || role);
      setError(null);
      return data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (role, userData) => {
    try {
      setLoading(true);
      const data = await authService.register(role, userData);
      setLocalAuth({ accessToken: data.accessToken, refreshToken: data.refreshToken, user: data.user });
      setUserRole(data.user?.role || role);
      setUser(normalizeUser(data.user));
      setError(null);
      return data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    clearLocalAuth();
    setUserRole('guest');
    setUser(null);
    setOrders([]);
    setUsers([]);
    setError(null);
  };

  const addCrop = async (cropData) => {
    try {
      setLoading(true);
      const payload = {
        ...cropData,
        farmerName: user?.name || 'Farmer',
      };
      const created = await farmerService.addCrop(payload);
      const normalized = normalizeCrop(created);
      setCrops((prev) => [normalized, ...prev]);
      return normalized;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const placeOrder = async (orderData) => {
    try {
      setLoading(true);
      const payload = {
        ...orderData,
        cropId: String(orderData.cropId),
        buyerName: user?.name || 'Buyer',
      };
      const created = await buyerService.placeOrder(payload);
      const normalized = normalizeOrder(created);
      setOrders((prev) => [normalized, ...prev]);
      return normalized;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const calculateDelivery = async (distance, quantity, unit) => {
    try {
      const payload = { distance, quantity, unit };
      const data = await generalService.calculateDelivery(payload);
      return data?.cost ?? 0;
    } catch (_err) {
      const base = 50;
      const perKm = 12;
      const weightFactor = unit === 'quintal' ? quantity * 1.5 : quantity * 0.2;
      return base + distance * perKm + weightFactor;
    }
  };

  return (
    <MockDataContext.Provider value={{
      crops,
      orders,
      users,
      userRole,
      user,
      loading,
      error,
      login,
      register,
      logout,
      addCrop,
      placeOrder,
      calculateDelivery,
      fetchCrops,
      fetchOrders,
      fetchAdminUsers,
      adminService,
      farmerService,
      buyerService,
      generalService,
    }}
    >
      {children}
    </MockDataContext.Provider>
  );
};

export const useMockData = () => React.useContext(MockDataContext);
