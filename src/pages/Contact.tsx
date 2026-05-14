import React from 'react';
import { MessageCircle, Mail, MapPin, Instagram } from 'lucide-react';

const Contact = () => {
  const handleWhatsAppCustomOrder = () => {
    window.open('https://api.whatsapp.com/send/?phone=916283632188&text&type=phone_number&app_absent=0', '_blank');
  };

  return (
    <div className="w-full py-16 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif italic text-[#5D4037] mb-4">Get in Touch</h1>
          <p className="text-[#8D6E63] text-sm max-w-2xl mx-auto">
            Whether you have a question, want a custom order, or just want to say hi, we'd love to hear from you!
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          
          {/* Contact Info & WhatsApp */}
          <div className="bg-white rounded-[40px] shadow-sm p-8 lg:p-12 border border-pink-50">
            <h2 className="text-2xl font-serif italic text-[#5D4037] mb-6">Contact Information</h2>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-white text-[#D88D9F] rounded-full flex items-center justify-center mr-4 flex-shrink-0 border border-[#F4B5C1]/30">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-[#5D4037]">WhatsApp Us</h3>
                  <p className="text-[#8D6E63] text-sm mb-1">Fastest way to reach us & place orders.</p>
                  <p className="text-[#D88D9F] font-bold">+91 62836 32188</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 h-12 bg-white text-[#D88D9F] rounded-full flex items-center justify-center mr-4 flex-shrink-0 border border-[#F4B5C1]/30">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-[#5D4037]">Email</h3>
                  <p className="text-[#8D6E63] text-sm mb-1">For collaborations & business inquiries.</p>
                  <p className="text-[#D88D9F] font-bold">jashanramgarhia51@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-white text-[#D88D9F] rounded-full flex items-center justify-center mr-4 flex-shrink-0 border border-[#F4B5C1]/30">
                  <Instagram size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-[#5D4037]">Instagram</h3>
                  <p className="text-[#8D6E63] text-sm mb-1">Follow us for updates & new designs.</p>
                  <a href="https://www.instagram.com/sunlights_crochet?igsh=eDhzYjZtMDUxZHRw&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-[#D88D9F] font-bold hover:text-[#F4B5C1] transition-colors">@sunlights_crochet</a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-white text-[#D88D9F] rounded-full flex items-center justify-center mr-4 flex-shrink-0 border border-[#F4B5C1]/30">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-[#5D4037]">Location</h3>
                  <p className="text-[#8D6E63] text-sm mb-1">Made with love in our home studio.</p>
                  <p className="text-[#8D6E63] text-sm font-medium">Shipping Worldwide 🌍</p>
                </div>
              </div>
            </div>

            <div className="bg-[#FFF0F3] rounded-[32px] p-8 border border-white shadow-sm">
              <h3 className="text-xl font-serif italic text-[#5D4037] mb-4">Custom Orders Available!</h3>
              <p className="text-[#8D6E63] text-sm mb-6 leading-relaxed">
                Have a specific color palette or a crazy amigurumi idea? We accept custom commissions. Tap the button below to discuss your idea with us on WhatsApp.
              </p>
              <button 
                onClick={handleWhatsAppCustomOrder}
                className="w-full bg-[#25D366] text-white py-3 px-4 rounded-xl text-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center space-x-2 border border-transparent hover:brightness-105"
              >
                <MessageCircle size={18} />
                <span>Message on WhatsApp</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
