import { Link } from 'react-router-dom';
import { FiCheckCircle } from 'react-icons/fi';

const OrderSuccess = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="bg-green-100 p-6 rounded-full mb-6">
        <FiCheckCircle size={64} className="text-primary" />
      </div>
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Order Placed Successfully</h2>
      <p className="text-lg text-gray-600 mb-8 max-w-md">
        Thank you for your purchase. Your bakery order has been placed successfully and will be delivered soon!
      </p>
      <div className="flex gap-4">
        <Link to="/" className="btn-secondary">
          Continue Shopping
        </Link>
        <Link to="/profile" className="btn-primary">
          View Orders
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
