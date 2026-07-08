import React from 'react';
import Button from '../ui/Button';

const Hero: React.FC = () => {
  return (
    <section id="home" className="pt-20 min-h-screen flex items-center relative overflow-hidden bg-beige-50">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-green-100 rounded-full opacity-50 blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-orange-100 rounded-full opacity-50 blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 py-16 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-brown-900 mb-6">
              <span className="block text-green-600">Edible Cups.</span>
              <span className="block text-orange-500">Zero Waste.</span>
              <span className="block">Pure Delight.</span>
            </h1>
            
            <p className="text-xl text-brown-700 mb-8 max-w-xl">
              Delicious, eco-friendly cups made from locally-sourced organic grains.
              Sip, eat, and leave nothing behind but a smile.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              >
                SIP + EAT
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => document.getElementById('how-its-made')?.scrollIntoView({ behavior: 'smooth' })}
              >
                How It's Made
              </Button>
            </div>
            
            <div className="mt-10 flex items-center space-x-6">
              <div className="flex items-center">
                <div className="text-green-600">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-brown-700 ml-2">100% Edible</span>
              </div>
              <div className="flex items-center">
                <div className="text-green-600">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-brown-700 ml-2">Eco Friendly</span>
              </div>
              <div className="flex items-center">
                <div className="text-green-600">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-brown-700 ml-2">Local Ingredients</span>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 relative">
            <div className="relative z-10 transform transition-transform duration-700 hover:rotate-3 hover:scale-105">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://cdn.create.vista.com/api/media/medium/483359916/stock-photo-coffee-or-tea-cup-with-roasted-coffee-beans-on-beige-background-edible-cups-as-new?token=" 
                  alt="Golden Crunch edible cup with ice cream" 
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent">
                  <div className="absolute bottom-6 left-6 bg-white bg-opacity-90 rounded-lg py-2 px-4 text-brown-900 font-bold">
                    From $4.99
                  </div>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-10 -right-10 z-0 w-40 h-40 bg-orange-100 rounded-full blur-md"></div>
            <div className="absolute -top-10 -left-10 z-0 w-40 h-40 bg-green-100 rounded-full blur-md"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;