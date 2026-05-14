import React, { useState } from 'react';
import { products } from '../data/products';
import { MessageCircle, X } from 'lucide-react';

const Shop = () => {
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  const filteredProducts = products;

  // Replace with actual WhatsApp number
  const whatsappNumber = "916283632188"; 

  const handleOrder = (product: typeof products[0]) => {
    setSelectedProduct(product);
  };

  const openWhatsApp = () => {
    if (!selectedProduct) return;
    const message = `Hi! I would like to order the ${selectedProduct.name} (₹${selectedProduct.price}).`;
    window.open(`https://api.whatsapp.com/send/?phone=916283632188&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`, '_blank');
  };

  return (
    <div className="w-full py-16 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif italic font-bold text-[#5D4037] mb-4">Shop Collection</h1>
          <p className="text-[#8D6E63] text-sm max-w-2xl mx-auto">
            Browse our handmade crochet items. 100% made with love and soft yarn.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, idx) => (
            <div key={product.id} className={`group rounded-[32px] p-4 flex flex-col border border-white hover:shadow-lg transition-all duration-300 \${idx % 2 === 0 ? 'bg-[#FEEFF1]' : 'bg-[#F9F3FF]'}`}>
              <div className="aspect-square w-full bg-white rounded-[24px] mb-4 flex items-center justify-center overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col flex-grow px-2">
                <h3 className="text-lg font-serif italic text-[#5D4037] mb-2 flex-grow mt-2">
                  {product.name}
                </h3>
                <div className="flex justify-between items-end mt-2">
                  <div className="flex items-center gap-2">
                    {product.originalPrice && (
                      <span className="text-gray-400 line-through text-sm">₹{product.originalPrice}</span>
                    )}
                    <span className="text-[#D88D9F] font-bold text-lg">₹{product.price}</span>
                  </div>
                  <button
                    onClick={() => handleOrder(product)}
                    className="px-4 py-2 bg-[#F4B5C1] text-white text-sm font-bold tracking-wider rounded border border-transparent hover:bg-[#D88D9F] transition-colors"
                  >
                    ORDER NOW
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No products found in this category.
          </div>
        )}
      </div>

      {/* Order Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#5D4037]/20 backdrop-blur-md">
          <div className="bg-[#FFF9F0] rounded-[32px] border border-[#FFE0B2] shadow-2xl max-w-md w-full overflow-hidden relative">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 text-[#8D6E63] hover:text-[#5D4037] hover:bg-white/50 rounded-full transition-colors z-10"
            >
              <X size={20} />
            </button>
            
            <div className="p-8">
              <h3 className="text-2xl font-serif italic text-[#5D4037] mb-6 text-center">Ready to order?</h3>
              
              <div className="bg-white/50 rounded-[24px] p-4 mb-6 flex items-center space-x-4 border border-white">
                <img src={selectedProduct.image} alt="" className="w-16 h-16 rounded-xl object-cover" />
                <div>
                  <h4 className="font-serif italic text-[#5D4037]">{selectedProduct.name}</h4>
                  <div className="flex justify-between items-end">
                    <div className="flex items-center gap-2">
                      {selectedProduct.originalPrice && (
                        <span className="text-gray-400 line-through text-xs">₹{selectedProduct.originalPrice}</span>
                      )}
                      <p className="text-[#D88D9F] font-bold text-sm">₹{selectedProduct.price}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-6 rounded-[24px] overflow-hidden border-4 border-white shadow-sm">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500" />
              </div>

              <button
                onClick={openWhatsApp}
                className="w-full bg-[#25D366] text-white py-3 px-4 rounded-xl text-sm font-bold tracking-widest uppercase transition-colors flex items-center justify-center space-x-2 border border-transparent hover:brightness-105"
              >
                <MessageCircle size={18} />
                <span>Order via WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Shop;
