import React from 'react';
import { benefits } from '../../data/benefits';
import { Utensils, Leaf, Wheat, Heart, Clock, BadgeCheck } from 'lucide-react';

const WhyUs: React.FC = () => {
  // Map for icons based on the icon name in the data
  const iconMap: Record<string, React.ReactNode> = {
    Utensils: <Utensils size={32} className="text-orange-500" />,
    Leaf: <Leaf size={32} className="text-orange-500" />,
    Wheat: <Wheat size={32} className="text-orange-500" />,
    Heart: <Heart size={32} className="text-orange-500" />,
    Clock: <Clock size={32} className="text-orange-500" />,
    BadgeCheck: <BadgeCheck size={32} className="text-orange-500" />
  };

  return (
    <section id="why-us" className="py-20 bg-green-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-bold">Our Benefits</span>
          <h2 className="text-3xl md:text-4xl font-bold text-brown-900 mt-2">Why Choose Golden Crunch?</h2>
          <p className="text-brown-700 mt-4 max-w-2xl mx-auto">
            Our edible cups aren't just sustainable—they're delicious, nutritious, and designed with care for both you and our planet.
          </p>
          <div className="w-24 h-1 bg-green-600 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <div 
              key={benefit.id} 
              className="bg-white p-6 rounded-xl shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                {iconMap[benefit.icon]}
              </div>
              <h3 className="text-xl font-bold text-brown-900 mb-2">{benefit.title}</h3>
              <p className="text-brown-700">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-xl p-8 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-brown-900 mb-4">Our Environmental Impact</h3>
              <p className="text-brown-700 mb-6">
                By choosing Golden Crunch edible cups, you're helping eliminate single-use waste and supporting sustainable agriculture.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-12 mr-4">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600 font-bold">1</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-brown-900">Reduced Landfill Waste</h4>
                    <p className="text-sm text-brown-700">Each edible cup saves one disposable cup from landfill</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-12 mr-4">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600 font-bold">2</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-brown-900">Lower Carbon Footprint</h4>
                    <p className="text-sm text-brown-700">40% less carbon emissions than traditional cups</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="w-12 mr-4">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600 font-bold">3</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-brown-900">Support Local Farmers</h4>
                    <p className="text-sm text-brown-700">We source ingredients from farms within 100 miles</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/886521/pexels-photo-886521.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Environmental impact of Golden Crunch cups" 
                className="rounded-lg shadow-md"
              />
              <div className="absolute -bottom-4 -right-4 bg-orange-500 text-white text-lg font-bold py-3 px-6 rounded-lg shadow-lg">
                100% Biodegradable
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;