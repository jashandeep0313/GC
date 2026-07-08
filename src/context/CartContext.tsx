import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartItem, Product } from '../types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  orderComplete: boolean;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; selectedSize: string } }
  | { type: 'REMOVE_ITEM'; payload: { id: number; selectedSize: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { id: number; selectedSize: string; quantity: number } }
  | { type: 'TOGGLE_CART' }
  | { type: 'CLEAR_CART' }
  | { type: 'PLACE_ORDER' };

interface CartContextType {
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const initialState: CartState = {
  items: [],
  isOpen: false,
  orderComplete: false,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, selectedSize } = action.payload;
      const existingItemIndex = state.items.findIndex(
        item => item.id === product.id && item.selectedSize === selectedSize
      );

      if (existingItemIndex >= 0) {
        // Item exists, update quantity
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + 1
        };
        return { ...state, items: updatedItems, isOpen: true };
      } else {
        // Add new item
        return {
          ...state,
          items: [...state.items, { ...product, quantity: 1, selectedSize }],
          isOpen: true
        };
      }
    }

    case 'REMOVE_ITEM': {
      const { id, selectedSize } = action.payload;
      return {
        ...state,
        items: state.items.filter(
          item => !(item.id === id && item.selectedSize === selectedSize)
        )
      };
    }

    case 'UPDATE_QUANTITY': {
      const { id, selectedSize, quantity } = action.payload;
      if (quantity <= 0) {
        // Remove item if quantity is zero or negative
        return {
          ...state,
          items: state.items.filter(
            item => !(item.id === id && item.selectedSize === selectedSize)
          )
        };
      }

      return {
        ...state,
        items: state.items.map(item =>
          item.id === id && item.selectedSize === selectedSize
            ? { ...item, quantity }
            : item
        )
      };
    }

    case 'TOGGLE_CART':
      return { ...state, isOpen: !state.isOpen };

    case 'CLEAR_CART':
      return { ...state, items: [], orderComplete: false };

    case 'PLACE_ORDER':
      return { ...state, orderComplete: true };

    default:
      return state;
  }
}

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const getTotalItems = (): number => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = (): number => {
    return state.items.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{ state, dispatch, getTotalItems, getTotalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};