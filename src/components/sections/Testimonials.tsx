import React, { useState } from 'react';
import { testimonials } from '../../data/testimonials';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-20 bg-beige-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-orange-500 font-bold">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold text-brown-900 mt-2">What Our Customers Say</h2>
          <p className="text-brown-700 mt-4 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what people are saying about Golden Crunch edible cups.
          </p>
          <div className="w-24 h-1 bg-green-600 mx-auto mt-4"></div>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Desktop Carousel */}
          <div className="hidden md:grid grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div 
                key={testimonial.id}
                className="bg-white p-6 rounded-xl shadow-md transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="w-14 h-14 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h4 className="font-bold text-brown-900">{testimonial.name}</h4>
                      <p className="text-sm text-brown-700">{testimonial.position}</p>
                    </div>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        className={i < testimonial.rating ? "text-orange-500 fill-orange-500" : "text-gray-300"}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-brown-700 italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>

          {/* Mobile Carousel */}
          <div className="md:hidden">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center">
                  <img 
                    src={testimonials[activeIndex].image} 
                    alt={testimonials[activeIndex].name} 
                    className="w-14 h-14 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-brown-900">{testimonials[activeIndex].name}</h4>
                    <p className="text-sm text-brown-700">{testimonials[activeIndex].position}</p>
                  </div>
                </div>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      className={i < testimonials[activeIndex].rating ? "text-orange-500 fill-orange-500" : "text-gray-300"}
                    />
                  ))}
                </div>
              </div>
              <p className="text-brown-700 italic">"{testimonials[activeIndex].quote}"</p>
            </div>

            <div className="flex justify-center mt-6 space-x-2">
              <button 
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center text-brown-900 hover:bg-orange-100"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="flex space-x-2">
                {testimonials.map((_, i) => (
                  <button 
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-3 h-3 rounded-full ${i === activeIndex ? 'bg-orange-500' : 'bg-gray-300'}`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  ></button>
                ))}
              </div>
              <button 
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center text-brown-900 hover:bg-orange-100"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;