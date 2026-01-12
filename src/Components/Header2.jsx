import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, ChevronDown, User, Sparkles } from 'lucide-react';

const Header2 = () => {
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#2874F0] text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
 
          <div className="flex items-center space-x-2">
            <Link to="/" className="flex flex-col hover:opacity-90 transition-opacity">
              <div className="flex items-center">
                <span className="text-2xl md:text-3xl font-bold italic">Flipkart</span>
                <div className="ml-1 flex items-center text-xs">
                  <span className="text-yellow-300 italic">Plus</span>
                  <Sparkles className="w-3 h-3 ml-0.5 text-yellow-300 fill-yellow-300" />
                </div>
              </div>
              <div className="flex items-center text-[10px] md:text-xs font-light italic">
                <span className="text-white/80">Explore</span>
                <span className="text-yellow-300 ml-1 font-semibold">Plus</span>
              </div>
            </Link>
          </div>
}
          <div className="flex-1 max-w-2xl mx-4 md:mx-8 bg-white">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for products, brands and more"
                className="w-full py-2 md:py-3 pl-4 pr-12 rounded-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
              <button className="absolute right-0 top-0 h-full px-4 bg-white hover:bg-gray-50 transition-colors rounded-r-sm">
                <Search className="w-5 h-5 text-blue-600" />
              </button>
            </div>
          </div>


          <div className="flex items-center space-x-4 md:space-x-6">
            

            <button className="bg-white text-blue-600 font-semibold px-6 py-2 rounded-sm hover:bg-gray-50 transition-colors whitespace-nowrap">
              Login
            </button>

            <Link 
              to="/seller" 
              className="hidden md:block font-medium hover:text-gray-200 transition-colors whitespace-nowrap"
            >
              Become a Seller
            </Link>

            
            <div className="relative hidden md:block">
              <button 
                onClick={() => setIsMoreOpen(!isMoreOpen)}
                className="flex items-center font-medium hover:text-gray-200 transition-colors"
                onBlur={() => setTimeout(() => setIsMoreOpen(false), 200)}
              >
                More
                <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${isMoreOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isMoreOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white text-gray-800 rounded-sm shadow-xl z-50 border border-gray-200">
                  <div className="py-2">
                    <Link to="/notifications" className="block px-4 py-2 hover:bg-gray-100 transition-colors">
                      Notification Preferences
                    </Link>
                    <Link to="/customer-care" className="block px-4 py-2 hover:bg-gray-100 transition-colors">
                      24x7 Customer Care
                    </Link>
                    <Link to="/advertise" className="block px-4 py-2 hover:bg-gray-100 transition-colors">
                      Advertise
                    </Link>
                    <Link to="/download" className="block px-4 py-2 hover:bg-gray-100 transition-colors">
                      Download App
                    </Link>
                  </div>
                </div>
              )}
            </div>

          
            <Link to="/cart" className="flex items-center font-medium hover:text-gray-200 transition-colors">
              <ShoppingCart className="w-6 h-6" />
              <span className="ml-1 hidden md:inline">Cart</span>
            </Link>
          </div>
        </div>
      </div>

    
      <div className="md:hidden bg-[#2874F0] border-t border-blue-400/30">
        <div className="flex justify-around items-center h-12">
          <Link to="/" className="flex flex-col items-center">
            <User className="w-5 h-5" />
            <span className="text-xs mt-1">Account</span>
          </Link>
          <Link to="/seller" className="flex flex-col items-center">
            <span className="text-xs mt-1">Seller</span>
          </Link>
          <Link to="/more" className="flex flex-col items-center">
            <ChevronDown className="w-5 h-5" />
            <span className="text-xs mt-1">More</span>
          </Link>
          <Link to="/cart" className="flex flex-col items-center">
            <ShoppingCart className="w-5 h-5" />
            <span className="text-xs mt-1">Cart</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header2;