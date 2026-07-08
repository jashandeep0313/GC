import { Product } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: "Original Grain Cup",
    description: "Our flagship edible cup made from organic barley and oats. Perfect for hot beverages and ice cream.",
    price: 4.99,
    image: "https://c8.alamy.com/comp/MR6EKM/homemade-vanilla-ice-cream-in-small-waffle-cup-served-with-purple-edible-flowers-and-metal-spoon-in-ceramic-plate-on-white-marble-kitchen-table-MR6EKM.jpg",
    sizes: ["Small", "Medium", "Large"],
    category: "Classic"
  },
  {
    id: 2,
    name: "Cinnamon Swirl",
    description: "A delicious cinnamon-infused cup that adds a subtle spice to your drink. Great with coffee or hot chocolate.",
    price: 5.49,
    image: "https://static.wixstatic.com/media/f2c381_8dc6f4953a7246a9888f06c15a35dd66~mv2.png/v1/fit/w_500,h_500,q_90/file.png",
    sizes: ["Small", "Medium", "Large"],
    category: "Flavored"
  },
  {
    id: 3,
    name: "Chocolate Dipped",
    description: "Our original cup with a chocolate-lined interior. The perfect way to end your drink with a sweet treat.",
    price: 5.99,
    image: "https://good-edi.com/cdn/shop/products/edible-chocolate-cups.jpg?v=1654604801&width=480",
    sizes: ["Small", "Medium", "Large"],
    category: "Premium"
  },
  {
    id: 4,
    name: "Seeded Variety",
    description: "A nutritious blend of seeds and grains for an extra health boost with your beverage.",
    price: 5.49,
    image: "https://m.media-amazon.com/images/I/61i1WoDv1bL.jpg",
    sizes: ["Small", "Medium", "Large"],
    category: "Specialty"
  },
  {
    id: 5,
    name: "Vanilla Bean",
    description: "Infused with real vanilla beans for a subtle sweetness that complements any beverage.",
    price: 5.49,
    image: "https://m.media-amazon.com/images/I/61F-ZAj4oxL.jpg",
    sizes: ["Small", "Medium", "Large"],
    category: "Flavored"
  },
  {
    id: 6,
    name: "Party Pack",
    description: "A variety pack of 6 different flavored cups, perfect for gatherings and special occasions.",
    price: 28.99,
    image: "https://m.media-amazon.com/images/I/61LUY8qdMqL._AC_UF894,1000_QL80_.jpg",
    sizes: ["Assorted"],
    category: "Bundles"
  }
];