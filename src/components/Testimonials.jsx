import React from 'react';
import { assets, testimonialsData } from '../assets/assets';

const Testimonials = () => {
  return (
    <div className="container mx-auto py-10 px-6 lg:px-32 w-full overflow-hidden" id="Testimonials">
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        Customer <span className="underline underline-offset-4 decoration-1 font-light">Testimonials</span>
      </h1>
      <p className="text-center text-gray-500 mb-12 max-w-80 mx-auto">
        Real Stories from Those Who Found Home with Us
      </p>

      <div className="flex flex-wrap justify-center gap-8">
        {testimonialsData.map((testimonial, index) => (
          <div
            key={index}
            className="w-full sm:w-[45%] lg:basis-1/3 max-w-sm shadow-lg rounded-lg px-6 py-8 text-center bg-white transition hover:shadow-xl"
          >
            <img
              className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              src={testimonial.image}
              alt={testimonial.alt || testimonial.name}
            />
            <h2 className="text-xl text-gray-800 font-semibold">{testimonial.name}</h2>
            <p className="text-gray-500 text-sm mb-3">{testimonial.title}</p>
            <div className="flex justify-center gap-1 mb-3">
              {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                <img key={starIndex} src={assets.star_icon} alt="star" className="w-4 h-4" />
              ))}
            </div>
            <p className="text-gray-600 text-sm">{testimonial.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
