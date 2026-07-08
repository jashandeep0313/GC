import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const Header: React.FC = () => {
  const { dispatch, getTotalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleCart = () => {
    dispatch({ type: 'TOGGLE_CART' });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      if (scrollPosition > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="text-2xl font-bold text-brown-900 flex items-center">
            <span className="text-green-600">Golden</span>
            <span className="text-orange-500">Crunch</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8">
            <a href="#home" className="text-brown-900 hover:text-orange-500 font-medium">Home</a>
            <a href="#about" className="text-brown-900 hover:text-orange-500 font-medium">About</a>
            <a href="#products" className="text-brown-900 hover:text-orange-500 font-medium">Products</a>
            <a href="#how-its-made" className="text-brown-900 hover:text-orange-500 font-medium">How It's Made</a>
            <a href="#why-us" className="text-brown-900 hover:text-orange-500 font-medium">Why Us</a>
            <a href="#testimonials" className="text-brown-900 hover:text-orange-500 font-medium">Testimonials</a>
            <a href="#contact" className="text-brown-900 hover:text-orange-500 font-medium">Contact</a>
          </nav>

          {/* Cart Button (Desktop) */}
          <button
            className="hidden lg:flex items-center text-brown-900 hover:text-orange-500 relative"
            onClick={toggleCart}
            aria-label="Open cart"
          >
            <ShoppingCart size={24} />
            {getTotalItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {getTotalItems()}
              </span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-brown-900 focus:outline-none"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`lg:hidden fixed inset-0 z-50 bg-white transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-center p-4 border-b">
            <a href="#" className="text-2xl font-bold text-brown-900 flex items-center">
              <span className="text-green-600">Golden</span>
              <span className="text-orange-500">Crunch</span>
            </a>
            <button
              className="text-brown-900"
              onClick={toggleMenu}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>
          <nav className="flex-1 flex flex-col p-4 space-y-4">
            <a href="#home" className="text-brown-900 py-2 border-b border-gray-100" onClick={toggleMenu}>Home</a>
            <a href="#about" className="text-brown-900 py-2 border-b border-gray-100" onClick={toggleMenu}>About</a>
            <a href="#products" className="text-brown-900 py-2 border-b border-gray-100" onClick={toggleMenu}>Products</a>
            <a href="#how-its-made" className="text-brown-900 py-2 border-b border-gray-100" onClick={toggleMenu}>How It's Made</a>
            <a href="#why-us" className="text-brown-900 py-2 border-b border-gray-100" onClick={toggleMenu}>Why Us</a>
            <a href="#testimonials" className="text-brown-900 py-2 border-b border-gray-100" onClick={toggleMenu}>Testimonials</a>
            <a href="#contact" className="text-brown-900 py-2 border-b border-gray-100" onClick={toggleMenu}>Contact</a>
            <button
              className="flex items-center text-brown-900 py-2 mt-4"
              onClick={() => {
                toggleCart();
                toggleMenu();
              }}
            >
              <ShoppingCart size={24} className="mr-2" />
              <span>Cart</span>
              {getTotalItems() > 0 && (
                <span className="ml-2 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;