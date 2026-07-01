import { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';

const PriceFilter = () => {
  const { sortOrder, setSortOrder } = useContext(ProductContext);

  return (
    <select 
      className="input-field max-w-[200px] cursor-pointer"
      value={sortOrder}
      onChange={(e) => setSortOrder(e.target.value)}
    >
      <option value="">Sort by Price</option>
      <option value="low-to-high">Low to High</option>
      <option value="high-to-low">High to Low</option>
    </select>
  );
};

export default PriceFilter;
