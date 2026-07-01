import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import OrderSummary from '../components/OrderSummary';

const Checkout = () => {
  const { user, addOrder } = useContext(AuthContext);
  const { cart, cartTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    landmark: '',
    pincode: '',
    notes: ''
  });

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [cart, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Dummy validation for required fields
    if (!formData.username || !formData.email || !formData.phone || !formData.address || !formData.pincode) {
      alert("Please fill all required fields");
      return;
    }

    const orderData = {
      products: cart.map(item => ({
        product: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      shippingAddress: formData.address,
      phone: formData.phone,
      notes: formData.notes,
      paymentMethod: 'Cash on Delivery',
      totalPrice: cartTotal
    };

    addOrder(orderData);
    clearCart();
    navigate('/order-success');
  };

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-4">Checkout</h2>
      
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Shipping Details</h3>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input required type="text" name="username" value={formData.username} onChange={handleChange} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input required type="email" name="email" value={formData.email} onChange={handleChange} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                <input required type="text" name="phone" value={formData.phone} onChange={handleChange} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Address *</label>
                <textarea required name="address" value={formData.address} onChange={handleChange} className="input-field" rows="3"></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Landmark</label>
                  <input type="text" name="landmark" value={formData.landmark} onChange={handleChange} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">PIN Code *</label>
                  <input required type="text" name="pincode" value={formData.pincode} onChange={handleChange} className="input-field" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Order Notes (Optional)</label>
                <textarea name="notes" value={formData.notes} onChange={handleChange} className="input-field" rows="2"></textarea>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <OrderSummary cart={cart} cartTotal={cartTotal} />
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Method</h3>
            <div className="p-4 border rounded-lg bg-gray-50 flex items-center gap-3">
              <input type="radio" checked readOnly className="h-4 w-4 text-primary" />
              <span className="font-medium">Cash on Delivery</span>
            </div>
            
            <button type="submit" className="btn-primary w-full mt-6 text-lg py-3">
              Place Order
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
