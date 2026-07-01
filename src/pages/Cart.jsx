import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import CartItem from '../components/CartItem';
import EmptyState from '../components/EmptyState';

const Cart = () => {
  const { cart, cartTotal, cartCount } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-4">Your Shopping Cart</h2>
      
      {cart.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            {cart.map(item => (
              <CartItem key={item._id} item={item} />
            ))}
          </div>
          
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Summary</h3>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Total Items</span>
                  <span>{cartCount}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-gray-900 border-t pt-4">
                  <span>Subtotal</span>
                  <span className="text-primary">₹{cartTotal}</span>
                </div>
              </div>
              <button 
                onClick={() => navigate('/checkout')}
                className="btn-primary w-full"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <EmptyState message="Your cart is empty." />
          <Link to="/" className="btn-primary mt-6 inline-block">
            Continue Shopping
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
