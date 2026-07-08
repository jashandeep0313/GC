import React, { useEffect, useRef } from 'react';
import { X, ShoppingCart, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Button from './Button';

const Cart: React.FC = () => {
  const { state, dispatch, getTotalItems, getTotalPrice } = useCart();
  const cartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cartRef.current && !cartRef.current.contains(event.target as Node) && state.isOpen) {
        dispatch({ type: 'TOGGLE_CART' });
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [state.isOpen, dispatch]);

  const handleCheckout = () => {
    dispatch({ type: 'PLACE_ORDER' });
    setTimeout(() => {
      dispatch({ type: 'CLEAR_CART' });
    }, 3000);
  };

  return (
    <>
      {/* Cart Toggle Button */}
      <button 
        className="fixed bottom-6 right-6 bg-orange-500 text-white p-3 rounded-full shadow-lg hover:bg-orange-600 transition-all z-30 flex items-center justify-center lg:hidden"
        onClick={() => dispatch({ type: 'TOGGLE_CART' })}
        aria-label="Open cart"
      >
        <ShoppingCart size={24} />
        {getTotalItems() > 0 && (
          <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
            {getTotalItems()}
          </span>
        )}
      </button>

      {/* Cart Sidebar */}
      <div 
        ref={cartRef}
        className={`fixed top-0 right-0 h-full bg-white shadow-2xl z-50 w-full max-w-md transform transition-transform duration-300 ease-in-out ${
          state.isOpen ? 'translate-x-0' : 'translate-x-full'
        } flex flex-col`}
      >
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-beige-100">
          <h2 className="text-xl font-bold text-brown-900 flex items-center">
            <ShoppingCart size={24} className="mr-2" /> Your Cart
            {getTotalItems() > 0 && (
              <span className="ml-2 bg-orange-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {getTotalItems()}
              </span>
            )}
          </h2>
          <button 
            onClick={() => dispatch({ type: 'TOGGLE_CART' })}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Close cart"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {state.orderComplete ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="bg-green-100 rounded-full p-4 mb-4">
                <svg className="w-16 h-16 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-green-600 mb-2">Order Placed!</h3>
              <p className="text-gray-600 mb-6">Thank you for your order. Your edible cups will be on their way soon!</p>
              <Button 
                onClick={() => dispatch({ type: 'CLEAR_CART' })}
                variant="primary"
              >
                Continue Shopping
              </Button>
            </div>
          ) : state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingCart size={64} className="text-gray-300 mb-4" />
              <h3 className="text-xl font-bold text-gray-400 mb-2">Your cart is empty</h3>
              <p className="text-gray-500 mb-6">Looks like you haven't added any items yet!</p>
              <Button 
                onClick={() => dispatch({ type: 'TOGGLE_CART' })}
                variant="outline"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-gray-200">
                {state.items.map((item) => (
                  <li key={`${item.id}-${item.selectedSize}`} className="py-4 flex">
                    <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="ml-4 flex flex-1 flex-col">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="text-sm font-medium text-gray-900">{item.name}</h3>
                          <p className="mt-1 text-xs text-gray-500">Size: {item.selectedSize}</p>
                        </div>
                        <p className="text-sm font-medium text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      <div className="flex items-center justify-between text-sm mt-2">
                        <div className="flex items-center border rounded-full">
                          <button
                            onClick={() =>
                              dispatch({
                                type: 'UPDATE_QUANTITY',
                                payload: { id: item.id, selectedSize: item.selectedSize, quantity: item.quantity - 1 }
                              })
                            }
                            className="p-1 flex items-center justify-center hover:bg-gray-100 rounded-l-full"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-2">{item.quantity}</span>
                          <button
                            onClick={() =>
                              dispatch({
                                type: 'UPDATE_QUANTITY',
                                payload: { id: item.id, selectedSize: item.selectedSize, quantity: item.quantity + 1 }
                              })
                            }
                            className="p-1 flex items-center justify-center hover:bg-gray-100 rounded-r-full"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            dispatch({
                              type: 'REMOVE_ITEM',
                              payload: { id: item.id, selectedSize: item.selectedSize }
                            })
                          }
                          className="text-orange-500 hover:text-orange-600 text-xs"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {!state.orderComplete && state.items.length > 0 && (
          <div className="border-t border-gray-200 p-4 bg-beige-100">
            <div className="flex justify-between text-base font-medium text-gray-900 mb-2">
              <p>Subtotal</p>
              <p>${getTotalPrice().toFixed(2)}</p>
            </div>
            <div className="flex justify-between text-sm text-gray-500 mb-4">
              <p>Shipping</p>
              <p>Calculated at checkout</p>
            </div>
            <Button
              variant="primary"
              fullWidth
              onClick={handleCheckout}
              className="flex items-center justify-center"
            >
              Checkout <ArrowRight size={16} className="ml-2" />
            </Button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;