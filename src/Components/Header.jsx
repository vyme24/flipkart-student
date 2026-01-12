import React from 'react';
import { Link } from 'react-router-dom';
import { 
  User, 
  ShoppingCart, 
  ShoppingBag, 
  MoreVertical,
  UserCircle,
  Star,
  Package,
  Heart,
  Award,
  Gift,
  Search
} from 'lucide-react';
import logo from '../assets/logo.png';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Left Section - Logo */}
        <div className="flex items-center">
          <Link to="/">
            <img 
              src={logo} 
              alt="Flipkart Logo" 
              className="w-24 h-auto"
            />
          </Link>
        </div>

        <div className="flex-1 max-w-2xl mx-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search For Products, Brand and More"
              className="w-full py-3 pl-12 pr-4 bg-[#F0F5FF] rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </div>

        <div className="flex items-center space-x-6">
          
          <div className="relative group">
            <div className="flex items-center space-x-1 cursor-pointer py-2 px-3 rounded hover:bg-gray-50 transition-all duration-200">
              <User className="text-gray-600" size={20} />
              <span className="font-medium">Login</span>
            </div>
            
            <div className="absolute right-0 top-full mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
              
           
              <div className="p-4 border-b border-gray-100">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm">New customer?</span>
                  <Link 
                    to="/Login" 
                    className="text-blue-600 font-medium text-sm hover:text-blue-800 flex items-center"
                  >
                    Sign Up →
                  </Link>
                </div>
              </div>

          
              <div className="py-2">
             
                <Link 
                  to="/profile" 
                  className="flex items-center px-4 py-3 hover:bg-gray-50 transition-all duration-200"
                >
                  <UserCircle className="text-gray-500 mr-3" size={18} />
                  <span>My Profile</span>
                </Link>
                
               
                <Link 
                  to="/plus" 
                  className="flex items-center px-4 py-3 hover:bg-gray-50 transition-all duration-200"
                >
                  <Star className="text-gray-500 mr-3" size={18} />
                  <span>Flipkart Plus Zone</span>
                </Link>
                
           
                <Link 
                  to="/orders" 
                  className="flex items-center px-4 py-3 hover:bg-gray-50 transition-all duration-200"
                >
                  <Package className="text-gray-500 mr-3" size={18} />
                  <span>Orders</span>
                </Link>
                
               
                <Link 
                  to="/wishlist" 
                  className="flex items-center px-4 py-3 hover:bg-gray-50 transition-all duration-200"
                >
                  <Heart className="text-gray-500 mr-3" size={18} />
                  <span>Wishlist</span>
                </Link>
                
           
                <Link 
                  to="/rewards" 
                  className="flex items-center px-4 py-3 hover:bg-gray-50 transition-all duration-200"
                >
                  <Award className="text-gray-500 mr-3" size={18} />
                  <span>Rewards</span>
                </Link>
              
                <Link 
                  to="/gift-cards" 
                  className="flex items-center px-4 py-3 hover:bg-gray-50 transition-all duration-200"
                >
                  <Gift className="text-gray-500 mr-3" size={18} />
                  <span>Gift Cards</span>
                </Link>
              </div>
            </div>
          </div>

       
          <Link 
            to="/cart" 
            className="flex items-center space-x-1 py-2 px-3 rounded hover:bg-gray-50 transition-all duration-200"
          >
            <ShoppingCart className="text-gray-600" size={20} />
            <span className="font-medium">Cart</span>
          </Link>

          <Link 
            to="/seller" 
            className="flex items-center space-x-1 py-2 px-3 rounded hover:bg-gray-50 transition-all duration-200"
          >
            <ShoppingBag className="text-gray-600" size={20} />
            <span className="font-medium">Become a Seller</span>
          </Link>

        
          <button className="flex items-center space-x-1 py-2 px-3 rounded hover:bg-gray-50 transition-all duration-200">
            <MoreVertical className="text-gray-600" size={20} />
            <span className="font-medium">More</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;