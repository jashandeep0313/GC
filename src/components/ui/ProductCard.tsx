import React, { useState } from 'react';
import { Product } from '../../types';
import Button from './Button';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { dispatch } = useCart();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = () => {
    dispatch({
      type: 'ADD_ITEM',
      payload: { product, selectedSize }
    });
  };

  return (
    <div 
      className="bg-white rounded-xl overflow-hidden shadow-md transition-all duration-300 hover:shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden h-64">
        <img 
          src={product.image} 
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`}
        />
        <div className="absolute top-3 right-3 bg-orange-500 text-white text-sm font-bold py-1 px-2 rounded-full">
          ${product.price.toFixed(2)}
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-bold text-brown-900 mb-2">{product.name}</h3>
        <p className="text-brown-700 mb-4 text-sm">{product.description}</p>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-brown-800 mb-2">Size</label>
          <div className="flex space-x-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                className={`px-3 py-1 text-sm rounded-full transition-colors ${
                  selectedSize === size
                    ? 'bg-green-600 text-white'
                    : 'bg-beige-200 text-brown-800 hover:bg-beige-300'
                }`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
        
        <Button 
          variant="primary" 
          fullWidth 
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;