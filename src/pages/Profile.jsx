import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { FiUser, FiPackage, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';

const Profile = () => {
  const { user, orders } = useContext(AuthContext);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* User Info */}
        <div className="md:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 bg-primary bg-opacity-10 text-primary rounded-full flex items-center justify-center mb-4">
                <FiUser size={40} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">{user?.username}</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-600">
                <FiMail className="text-primary" />
                <span>{user?.email}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <FiPhone className="text-primary" />
                <span>{user?.phone || 'No phone added'}</span>
              </div>
              <div className="flex items-start gap-3 text-gray-600">
                <FiMapPin className="text-primary mt-1" />
                <span>{user?.address || 'No address added'}</span>
              </div>
            </div>
            
            <button className="btn-secondary w-full mt-6">Edit Profile</button>
          </div>
        </div>

        {/* Orders History */}
        <div className="md:col-span-2">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2 border-b pb-4">
              <FiPackage /> Order History
            </h3>
            
            {orders.length > 0 ? (
              <div className="space-y-6">
                {orders.map((order, idx) => (
                  <div key={idx} className="border border-gray-100 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-4 border-b border-gray-50 pb-4">
                      <div>
                        <p className="text-sm text-gray-500">Order ID: #{order._id}</p>
                        <p className="text-sm font-medium text-gray-900">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                        {order.status}
                      </span>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      {order.products.map(product => (
                        <div key={product._id} className="flex justify-between text-sm">
                          <span className="text-gray-600">{product.name} x{product.quantity}</span>
                          <span className="font-medium">₹{product.price * product.quantity}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                      <span className="text-sm text-gray-500">Payment: {order.paymentMethod}</span>
                      <span className="font-bold text-gray-900 text-lg">Total: ₹{order.totalPrice}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">You haven't placed any orders yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
