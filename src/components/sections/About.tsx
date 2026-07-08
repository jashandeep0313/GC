import React from 'react';
import { Leaf, Coffee, Wheat } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-bold">Our Story</span>
          <h2 className="text-3xl md:text-4xl font-bold text-brown-900 mt-2">Crafting Delicious Sustainability</h2>
          <div className="w-24 h-1 bg-green-600 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-lg overflow-hidden shadow-xl">
              <img 
                src="https://static.wixstatic.com/media/e60d28_77a9c85877bd4c12aa8ac6726b317cac~mv2.jpg/v1/fill/w_640,h_702,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/e60d28_77a9c85877bd4c12aa8ac6726b317cac~mv2.jpg" 
                alt="Organic grains for Golden Crunch cups" 
                className="w-full h-auto"
              />
            </div>
            <div className="absolute top-10 -right-5 w-64 h-64 bg-orange-100 rounded-full opacity-40 -z-10"></div>
            <div className="absolute -bottom-5 -left-5 w-64 h-64 bg-green-100 rounded-full opacity-40 -z-10"></div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-brown-900 mb-6">Our Mission</h3>
            <p className="text-brown-700 mb-6 leading-relaxed">
              Founded in 2022, Golden Crunch began with a simple vision: create delicious, functional cups that could be 
              eaten after use, eliminating waste entirely. Our journey started in a small kitchen, experimenting with 
              different grain blends until we perfected our signature recipe.
            </p>
            <p className="text-brown-700 mb-8 leading-relaxed">
              Today, we partner with local organic farmers to source the highest quality ingredients, support sustainable 
              agriculture, and reduce our carbon footprint. Every Golden Crunch cup represents our commitment to innovating 
              delicious solutions for a healthier planet.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-beige-100 p-4 rounded-lg text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Leaf className="text-green-600" size={24} />
                </div>
                <h4 className="font-bold text-brown-900 mb-1">Eco-Friendly</h4>
                <p className="text-brown-700 text-sm">Zero waste solution for a cleaner planet</p>
              </div>
              
              <div className="bg-beige-100 p-4 rounded-lg text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Coffee className="text-green-600" size={24} />
                </div>
                <h4 className="font-bold text-brown-900 mb-1">Delicious</h4>
                <p className="text-brown-700 text-sm">Tasty treats that enhance your drink</p>
              </div>
              
              <div className="bg-beige-100 p-4 rounded-lg text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Wheat className="text-green-600" size={24} />
                </div>
                <h4 className="font-bold text-brown-900 mb-1">Organic</h4>
                <p className="text-brown-700 text-sm">Made with locally-sourced ingredients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;