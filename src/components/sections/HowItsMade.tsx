import React from 'react';
import { processSteps } from '../../data/process';
import { Wheat, Milk as Mill, CircleDot, Sun, CheckCircle } from 'lucide-react';

const HowItsMade: React.FC = () => {
  // Map for icons based on the icon name in the data
  const iconMap: Record<string, React.ReactNode> = {
    Wheat: <Wheat size={32} className="text-green-600" />,
    Mill: <Mill size={32} className="text-green-600" />,
    CircleDot: <CircleDot size={32} className="text-green-600" />,
    Sun: <Sun size={32} className="text-green-600" />,
    CheckCircle: <CheckCircle size={32} className="text-green-600" />
  };

  return (
    <section id="how-its-made" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-bold">Our Process</span>
          <h2 className="text-3xl md:text-4xl font-bold text-brown-900 mt-2">How It's Made</h2>
          <p className="text-brown-700 mt-4 max-w-2xl mx-auto">
            From grain to cup, our sustainable process creates delicious, edible cups with minimal environmental impact.
          </p>
          <div className="w-24 h-1 bg-green-600 mx-auto mt-4"></div>
        </div>

        <div className="relative">
          {/* Process Steps */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-green-200 transform -translate-x-1/2"></div>
          
          <div className="space-y-12 relative">
            {processSteps.map((step, index) => (
              <div 
                key={step.id} 
                className={`flex flex-col md:flex-row gap-8 md:gap-16 items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="w-full md:w-1/2 flex justify-center">
                  <div className="relative">
                    {/* Step graphic with icon */}
                    <div className="bg-beige-100 p-8 rounded-2xl shadow-md relative z-10 transform transition-transform hover:scale-105">
                      <div className="w-16 h-16 bg-beige-200 rounded-full flex items-center justify-center mb-4">
                        {iconMap[step.icon]}
                      </div>
                      <h3 className="text-xl font-bold text-brown-900 mb-2">{step.title}</h3>
                      <p className="text-brown-700">{step.description}</p>
                    </div>
                    
                    {/* Connecting dot on the line (desktop only) */}
                    <div className="hidden md:block absolute top-1/2 left-1/2 transform -translate-y-1/2 translate-x-8 z-20">
                      <div className={`w-8 h-8 rounded-full bg-orange-500 border-4 border-white ${
                        index % 2 === 0 ? '-translate-x-[10rem]' : 'translate-x-[2rem]'
                      }`}></div>
                    </div>
                  </div>
                </div>
                
                {/* Step number visible on mobile (hidden on desktop) */}
                <div className="md:hidden w-10 h-10 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center">
                  {step.id}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItsMade;