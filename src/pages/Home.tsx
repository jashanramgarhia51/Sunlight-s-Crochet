import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Heart } from 'lucide-react';
import { products } from '../data/products';

const Home = () => {
  const featuredProducts = products.filter(p => p.isPopular);

  return (
    <div className="w-full bg-transparent">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-2 pb-4 sm:pt-20 sm:pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[40px] p-8 lg:p-12 shadow-sm border border-pink-50 lg:grid lg:grid-cols-12 lg:gap-8 items-center">
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left flex flex-col justify-center">
              <div className="inline-block px-3 py-1 bg-[#FFF0F3] text-[#D88D9F] text-[10px] font-bold rounded-full mb-4 tracking-widest uppercase w-max sm:mx-auto lg:mx-0">
                100% Handmade
              </div>
              <h1 className="text-5xl tracking-tight font-serif italic leading-tight text-[#5D4037] sm:text-6xl lg:text-5xl xl:text-6xl">
                <span className="block xl:inline">Made with Love &</span>{' '}
                <span className="block text-[#F4B5C1] xl:inline">Soft Yarn</span>
              </h1>
              <p className="mt-2 text-[#8D6E63] text-sm leading-relaxed mb-4 sm:max-w-xl sm:mx-auto lg:mx-0">
                Unique, cute, and aesthetic crochet creations. From cozy sweaters to adorable plushies, each stitch is filled with warmth.
              </p>
              <div className="mt-2 sm:mx-auto sm:text-center lg:text-left lg:mx-0 flex flex-wrap gap-4 justify-center lg:justify-start">
                <Link
                  to="/shop"
                  className="bg-[#F4B5C1] text-white px-8 py-3 rounded-full text-sm font-bold shadow-lg shadow-pink-100 uppercase tracking-widest hover:brightness-105 transition-all"
                >
                  Explore Collection
                </Link>
              </div>
            </div>
            <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
              <div className="relative mx-auto w-full rounded-[32px] border-4 border-white shadow-xl lg:max-w-md overflow-hidden aspect-[4/5]">
                <img
                  className="w-full h-full object-cover"
                  src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/2acdbe0d-bf74-4176-8c1b-dae6c56d77cf/dh3k140-ca1bbbc2-ea95-42b6-a6c9-2a3fbe8264d2.jpg/v1/fill/w_1280,h_1280,q_75,strp/crochet_flower_bouquet_by_ooolalandcrochet_dh3k140-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTI4MCIsInBhdGgiOiIvZi8yYWNkYmUwZC1iZjc0LTQxNzYtOGMxYi1kYWU2YzU2ZDc3Y2YvZGgzazE0MC1jYTFiYmJjMi1lYTk1LTQyYjYtYTZjOS0yYTNmYmU4MjY0ZDIuanBnIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.x2JTzMOk8Ha71PMookquVIA2rH0_h83kNvEcXOXRJVY"
                  alt="Cute crochet handmade items"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-900/40 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="pt-2 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-serif italic font-bold text-[#5D4037] mb-2">Popular Picks</h2>
              <p className="text-[#8D6E63] text-sm">Our customer favorites this season</p>
            </div>
            <Link to="/shop" className="hidden sm:flex text-[#D88D9F] hover:text-[#F4B5C1] font-bold text-sm uppercase tracking-widest items-center transition-colors">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, idx) => (
              <Link key={product.id} to={`/shop`} className={`group flex flex-col p-4 rounded-[32px] border border-white hover:shadow-lg transition-all duration-300 ${idx % 2 === 0 ? 'bg-[#FEEFF1]' : 'bg-[#F9F3FF]'}`}>
                <div className="aspect-[4/3] w-full rounded-[24px] overflow-hidden bg-white relative mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="px-2 pb-2">
                  <div className="flex justify-between items-end">
                    <div>
                      <h3 className="text-lg font-serif italic text-[#5D4037]">
                        {product.name}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      {product.originalPrice && (
                        <span className="text-gray-400 line-through text-sm">₹{product.originalPrice}</span>
                      )}
                      <span className="text-[#D88D9F] font-bold">₹{product.price}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-10 sm:hidden text-center">
            <Link to="/shop" className="inline-flex px-8 py-3 bg-white border border-[#F4B5C1] text-[#D88D9F] rounded-full text-xs font-bold uppercase tracking-widest">
              View All Collection <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center p-8 rounded-[32px] bg-[#FEEFF1] border border-white shadow-sm">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#D88D9F] mb-4">
                <Heart size={24} />
              </div>
              <h3 className="font-serif italic text-xl font-bold text-[#5D4037] mb-2">Handmade with Love 💖</h3>
              <p className="text-[#8D6E63] text-sm font-medium">Every piece is carefully crafted stitch by stitch.</p>
            </div>
            <div className="flex flex-col items-center p-8 rounded-[32px] bg-[#F9F3FF] border border-white shadow-sm">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#D88D9F] mb-4">
                <Sparkles size={24} />
              </div>
              <h3 className="font-serif italic text-xl font-bold text-[#5D4037] mb-2">Highest Quality Yarn</h3>
              <p className="text-[#8D6E63] text-sm font-medium">Soft, durable, and aesthetic pastel materials.</p>
            </div>
            <div className="flex flex-col items-center p-8 rounded-[32px] bg-[#FFF0F3] border border-white shadow-sm">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#D88D9F] mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path>
                </svg>
              </div>
              <h3 className="font-serif italic text-xl font-bold text-[#5D4037] mb-2">Customizable</h3>
              <p className="text-[#8D6E63] text-sm font-medium">Pick your colors and designs for a unique item.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
