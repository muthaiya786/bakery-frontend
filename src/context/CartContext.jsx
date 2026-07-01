import { createContext, useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      fetchCart();
    } else {
      setCart([]);
      setCartTotal(0);
      setCartCount(0);
    }
  }, [user]);

  const updateCartState = (cartData) => {
    if (cartData && cartData.products) {
      // flatten the cart products for easy rendering
      const flattenedCart = cartData.products.map(item => ({
        ...item.product,
        quantity: item.quantity
      }));
      setCart(flattenedCart);
      setCartTotal(cartData.subtotal || 0);
      setCartCount(cartData.products.reduce((acc, curr) => acc + curr.quantity, 0));
    } else {
      setCart([]);
      setCartTotal(0);
      setCartCount(0);
    }
  };

  const fetchCart = async () => {
    try {
      const res = await api.get('/cart');
      updateCartState(res.data);
    } catch (error) {
      console.error("Error fetching cart", error);
    }
  };

  const addToCart = async (product, quantity = 1) => {
    if (!user) {
      alert("Please login to add items to your cart");
      return;
    }
    try {
      const res = await api.post('/cart', { productId: product._id, quantity });
      updateCartState(res.data);
    } catch (error) {
      console.error("Error adding to cart", error);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const res = await api.delete(`/cart/${productId}`);
      updateCartState(res.data);
    } catch (error) {
      console.error("Error removing from cart", error);
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      const res = await api.put('/cart', { productId, quantity: newQuantity });
      updateCartState(res.data);
    } catch (error) {
      console.error("Error updating quantity", error);
    }
  };

  const clearCart = async () => {
    try {
      const res = await api.delete('/cart/clear');
      updateCartState(res.data);
    } catch (error) {
      console.error("Error clearing cart", error);
    }
  };

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};
