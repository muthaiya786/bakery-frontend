const OrderSummary = ({ cart, cartTotal }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">Order Summary</h3>
      
      <div className="space-y-4 mb-6">
        {cart.map(item => (
          <div key={item._id} className="flex justify-between items-center text-sm">
            <span className="text-gray-600 truncate mr-4">
              {item.name} <span className="text-gray-400">x{item.quantity}</span>
            </span>
            <span className="font-medium text-gray-900 whitespace-nowrap">
              ₹{item.price * item.quantity}
            </span>
          </div>
        ))}
      </div>
      
      <div className="border-t pt-4">
        <div className="flex justify-between items-center text-lg font-bold">
          <span className="text-gray-900">Total Price</span>
          <span className="text-primary">₹{cartTotal}</span>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-right">
          Shipping calculated at checkout.
        </p>
      </div>
    </div>
  );
};

export default OrderSummary;
