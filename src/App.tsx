import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Products from './components/sections/Products';
import HowItsMade from './components/sections/HowItsMade';
import WhyUs from './components/sections/WhyUs';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import Cart from './components/ui/Cart';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <div className="font-sans">
        <Header />
        <main>
          <Hero />
          <About />
          <Products />
          <HowItsMade />
          <WhyUs />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <Cart />
      </div>
    </CartProvider>
  );
}

export default App;