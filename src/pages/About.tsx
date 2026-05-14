import React from 'react';
import { Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="w-full py-16 bg-transparent">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div>
          <div className="inline-block px-3 py-1 bg-[#FFF0F3] text-[#D88D9F] text-[10px] font-bold rounded-full mb-6 tracking-widest uppercase">
              Our Story
            </div>
            
            <h1 className="text-4xl font-serif italic text-[#5D4037] mb-6 sm:text-5xl lg:text-6xl leading-tight">
              Knots, Loops, &<br/> <span className="text-[#F4B5C1]">Lots of Love.</span>
            </h1>
            
            <div className="space-y-6 text-sm md:text-base text-[#8D6E63] leading-relaxed">
              <p>
                Welcome to <span className="font-bold text-[#D88D9F] italic font-serif text-lg">Sunlight's Crochet</span>, a small handmade business born from a deep love for yarn and creativity. What started as a cozy hobby on rainy afternoons quickly blossomed into a passion for crafting beautiful, high-quality crochet pieces.
              </p>
              <p>
                We specialize in creating cute, aesthetic, and functional items—from trendy bags and cozy sweaters to adorable amigurumi toys and charming home decor.
              </p>
              <p>
                Every single item in our shop is <span className="font-bold text-[#D88D9F]">100% handmade</span> by a single pair of hands. We believe in slow fashion, unique designs, and the magic of creating something beautiful from just a hook and a ball of soft yarn.
              </p>
              <p>
                Whether you're looking for the perfect gift or treating yourself, we hope our creations bring a little bit of sunshine and warmth into your life.
              </p>
            </div>
            
            <div className="mt-10 p-8 bg-white rounded-[32px] border border-pink-50 shadow-sm text-center">
              <h3 className="font-serif italic text-xl font-bold text-[#5D4037] mb-4">Why choose us?</h3>
              <ul className="space-y-3 inline-block text-left">
                <li className="flex items-center text-[#8D6E63] font-medium text-sm">
                  <div className="w-2 h-2 rounded-full bg-[#F4B5C1] mr-3"></div>
                  High-quality, soft, and durable yarn.
                </li>
                <li className="flex items-center text-[#8D6E63] font-medium text-sm">
                  <div className="w-2 h-2 rounded-full bg-[#F4B5C1] mr-3"></div>
                  Cute, pastel, and aesthetic designs.
                </li>
                <li className="flex items-center text-[#8D6E63] font-medium text-sm">
                  <div className="w-2 h-2 rounded-full bg-[#F4B5C1] mr-3"></div>
                  Custom orders available to match your style.
                </li>
              </ul>
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;
