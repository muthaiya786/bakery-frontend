import { useContext } from 'react';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { CartContext } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useContext(CartContext);

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100 mb-4">
      <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg" />
      <div className="flex-grow">
        <h4 className="text-lg font-semibold text-gray-900">{item.name}</h4>
        <p className="text-gray-500 font-medium">₹{item.price}</p>
      </div>
      <div className="flex items-center gap-3">
        <button 
          onClick={() => updateQuantity(item._id, item.quantity - 1)}
          className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
        >
          <FiMinus size={18} />
        </button>
        <span className="w-8 text-center font-medium">{item.quantity}</span>
        <button 
          onClick={() => updateQuantity(item._id, item.quantity + 1)}
          className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
        >
          <FiPlus size={18} />
        </button>
      </div>
      <div className="text-right min-w-[80px]">
        <p className="font-bold text-gray-900 mb-2">₹{item.price * item.quantity}</p>
        <button 
          onClick={() => removeFromCart(item._id)}
          className="text-red-500 hover:text-red-700 p-2 transition-colors"
        >
          <FiTrash2 size={20} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
