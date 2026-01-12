import React from "react";

const Navbar = () => {
  return (
    <div className="container w-full mx-auto bg-white my-4">
      <div className="max-w-8xl px-6 py-3 text-center relative">
        <div className="grid grid-cols-9 gap-2 ">
          
       
          <div className="cursor-pointer group">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/e00302d428f5c7be.png?q=100" className="mx-auto" alt="Minutes" />
            <p className="mt-2 text-[11px] font-bold group-hover:text-blue-600">Minutes</p>
          </div>
          <div className="cursor-pointer group">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/5f2ee7f883cdb774.png?q=100" className="mx-auto " alt="Mobiles" />
            <p className="mt-2 text-[11px] font-bold   group-hover:text-blue-600">Mobiles & Tablets</p>
          </div>

         
          <div className="relative cursor-pointer group">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/ff559cb9d803d424.png?q=100" className="mx-auto" alt="Fashion" />
            <div className="flex items-center justify-center mt-2 space-x-1">
              <p className="text-[11px] font-bold group-hover:text-blue-600">Fashion</p>
              <svg className="w-2.5 h-2.5 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

         
            <div className="absolute left-0 top-full hidden group-hover:flex bg-white shadow-2xl border border-gray-100 rounded-sm z-50 min-w-[550px] cursor-default">
              
            
              <div className="w-64 bg-white border-r border-gray-100 py-2">
                <div className="flex items-center justify-between px-4 py-3 bg-blue-50 text-blue-600 font-semibold text-sm">
                  <span>Men's Top Wear</span>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Men's Bottom Wear</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Women Ethnic</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Men Footwear</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Women Footwear</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Watches and Accessories</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Women Western</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Bags, Suitcases & Luggage</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Kids</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Essentials</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Winter</div>
              </div>

   
              <div className="flex-1 bg-white py-2 min-w-[280px]">
                <div className="px-6 py-3 text-gray-900 font-bold text-[11px] text-left">
                  More in Men's Top Wear
                </div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">All</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's T-Shirts</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Casual Shirts</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Formal Shirts</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Kurtas</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Ethnic Sets</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Blazers</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Raincoat</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Windcheaters</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Suit</div>
                <div className="px-6 py-2.5 text-gray-900 font-bold text-sm text-left hover:text-blue-600 cursor-pointer">Men's Fabrics</div>
              </div>

            </div>
          </div>

          {/* Electronics */}
         <div className="relative cursor-pointer group">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/af646c36d74c4be9.png?q=100" className="mx-auto" alt="Fashion" />
            <div className="flex items-center justify-center mt-2 space-x-1">
              <p className="text-[11px] font-bold group-hover:text-blue-600">Electronics</p>
              <svg className="w-2.5 h-2.5 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

         
            <div className="absolute left-0 top-full hidden group-hover:flex bg-white shadow-2xl border border-gray-100 rounded-sm z-50 min-w-[550px] cursor-default">
              
              
              <div className="w-64 bg-white border-r border-gray-100 py-2">
                <div className="flex items-center justify-between px-4 py-3 bg-blue-50 text-blue-600 font-semibold text-sm">
                  <span>Men's Top Wear</span>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Men's Bottom Wear</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Women Ethnic</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Men Footwear</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Women Footwear</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Watches and Accessories</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Women Western</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Bags, Suitcases & Luggage</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Kids</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Essentials</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Winter</div>
              </div>

              {/* Right Column: Sub-category List */}
              <div className="flex-1 bg-white py-2 min-w-[280px]">
                <div className="px-6 py-3 text-gray-900 font-bold text-[11px] text-left">
                  More in Men's Top Wear
                </div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">All</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's T-Shirts</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Casual Shirts</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Formal Shirts</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Kurtas</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Ethnic Sets</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Blazers</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Raincoat</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Windcheaters</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Suit</div>
                <div className="px-6 py-2.5 text-gray-900 font-bold text-sm text-left hover:text-blue-600 cursor-pointer">Men's Fabrics</div>
              </div>

            </div>
          </div>
          
          <div className="cursor-pointer group">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/e90944802d996756.jpg?q=100" className="mx-auto" alt="TVs" />
            <p className="mt-2 text-[11px] font-medium group-hover:text-blue-600">TVs & Appliances</p>
          </div>

      
          <div className="relative cursor-pointer group">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/1788f177649e6991.png?q=100" className="mx-auto" alt="Fashion" />
            <div className="flex items-center justify-center mt-2 space-x-1">
              <p className="text-[11px] font-medium group-hover:text-blue-600">Home & Furniture</p>
              <svg className="w-2.5 h-2.5 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

          
            <div className="absolute left-0 top-full hidden group-hover:flex bg-white shadow-2xl border border-gray-100 rounded-sm z-50 min-w-[550px] cursor-default">

              <div className="w-64 bg-white border-r border-gray-100 py-2">
                <div className="flex items-center justify-between px-4 py-3 bg-blue-50 text-blue-600 font-semibold text-sm">
                  <span>Men's Top Wear</span>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Men's Bottom Wear</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Women Ethnic</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Men Footwear</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Women Footwear</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Watches and Accessories</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Women Western</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Bags, Suitcases & Luggage</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Kids</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Essentials</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Winter</div>
              </div>

           
              <div className="flex-1 bg-white py-2 min-w-[280px]">
                <div className="px-6 py-3 text-gray-900 font-bold text-[11px] text-left">
                  More in Men's Top Wear
                </div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">All</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's T-Shirts</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Casual Shirts</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Formal Shirts</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Kurtas</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Ethnic Sets</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Blazers</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Raincoat</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Windcheaters</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Suit</div>
                <div className="px-6 py-2.5 text-gray-900 font-bold text-sm text-left hover:text-blue-600 cursor-pointer">Men's Fabrics</div>
              </div>

            </div>
          </div>

        
          <div className="cursor-pointer group">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/3c647c2e0d937dc5.png?q=100" className="mx-auto" alt="Flights" />
            <p className="mt-2 text-[11px] font-medium group-hover:text-blue-600">Flight Bookings</p>
          </div>

     
          <div className="relative cursor-pointer group">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/ff559cb9d803d424.png?q=100" className="mx-auto" alt="Fashion" />
            <div className="flex items-center justify-center mt-2 space-x-1">
              <p className="text-[11px] font-medium group-hover:text-blue-600">Fashion</p>
              <svg className="w-2.5 h-2.5 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

           
            <div className="absolute left-1/2 -translate-x-1/2  hidden group-hover:flex bg-white shadow-2xl border border-gray-100 rounded-sm z-50 min-w-[550px] cursor-default">
              
           
              <div className="w-64 bg-white border-r border-gray-100 py-2">
                <div className="flex items-center justify-between px-4 py-3 bg-blue-50 text-blue-600 font-semibold text-sm">
                  <span>Men's Top Wear</span>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Men's Bottom Wear</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Women Ethnic</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Men Footwear</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Women Footwear</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Watches and Accessories</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Women Western</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Bags, Suitcases & Luggage</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Kids</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Essentials</div>
                <div className="px-4 py-3 text-gray-800 text-sm text-left hover:bg-gray-50 hover:text-blue-600">Winter</div>
              </div>

              <div className="flex-1 bg-white py-2 min-w-[280px]">
                <div className="px-6 py-3 text-gray-900 font-bold text-[11px] text-left">
                  More in Men's Top Wear
                </div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">All</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's T-Shirts</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Casual Shirts</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Formal Shirts</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Kurtas</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Ethnic Sets</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Blazers</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Raincoat</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Windcheaters</div>
                <div className="px-6 py-2.5 text-gray-700 text-sm text-left hover:text-blue-600 cursor-pointer">Men's Suit</div>
                <div className="px-6 py-2.5 text-gray-900 font-sm text-sm text-left hover:text-blue-600 cursor-pointer">Men's Fabrics</div>
              </div>

            </div>
          </div>

      
          <div className="cursor-pointer group">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/29327f40e9c4d26b.png" className="mx-auto" alt="Grocery" />
            <p className="mt-2 text-[11px] font-medium group-hover:text-blue-600">Grocery</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Navbar;