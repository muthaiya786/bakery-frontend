import { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';
import { FiSearch } from 'react-icons/fi';

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useContext(ProductContext);

  return (
    <div className="relative max-w-md w-full">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <FiSearch className="text-gray-400" />
      </div>
      <input
        type="text"
        className="input-field pl-10"
        placeholder="Search bakery products..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
