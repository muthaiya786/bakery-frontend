import { FiPackage } from 'react-icons/fi';

const EmptyState = ({ message = "No items found." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="bg-gray-100 p-6 rounded-full mb-4">
        <FiPackage size={48} className="text-gray-400" />
      </div>
      <h3 className="text-xl font-medium text-gray-900 mb-2">Oops!</h3>
      <p className="text-gray-500">{message}</p>
    </div>
  );
};

export default EmptyState;
