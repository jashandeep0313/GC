import React from 'react';
import ProductCard from '../ui/ProductCard';
import { products } from '../../data/products';

const Products: React.FC = () => {
  return (
    <section id="products" className="py-20 bg-beige-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-bold">Our Products</span>
          <h2 className="text-3xl md:text-4xl font-bold text-brown-900 mt-2">Delicious Edible Cups</h2>
          <p className="text-brown-700 mt-4 max-w-2xl mx-auto">
            Browse our selection of edible, eco-friendly cups made from organic grains. Perfect for hot and cold beverages, ice cream, and more!
          </p>
          <div className="w-24 h-1 bg-green-600 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;