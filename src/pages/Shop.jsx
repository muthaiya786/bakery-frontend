import { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import PriceFilter from '../components/PriceFilter';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';

const Shop = () => {
  const { products, loading } = useContext(ProductContext);

  if (loading) {
    return <Loader />;
  }

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-primary bg-opacity-10 rounded-2xl p-8 md:p-12 text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Fresh Bakery Products Everyday
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Freshly baked cakes, breads and snacks delivered to your doorstep.
        </p>
        <button className="btn-primary text-lg px-8 py-3">Shop Now</button>
      </div>

      {/* Filters Section */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
        <SearchBar />
        <PriceFilter />
      </div>

      {/* Products Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <EmptyState message="No Products Found" />
      )}
    </div>
  );
};

export default Shop;
