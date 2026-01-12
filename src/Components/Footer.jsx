import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#212121] text-white font-sans pt-12 pb-8 px-6 md:px-16 text-[12px]">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 border-b border-[#454d5e] pb-10">
       
        <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-4">
          
          <section>
            <h2 className="text-[#878787] mb-3 font-normal">ABOUT</h2>
            <ul className="space-y-1.5 font-semibold text-[12px]">
              <li className="hover:underline cursor-pointer">Contact Us</li>
              <li className="hover:underline cursor-pointer">Careers</li>
            </ul>
          </section>

          
          <section>
            <h2 className="text-[#878787] mb-3 font-normal">HELP</h2>
            <ul className="space-y-1.5 font-semibold text-[12px]">
              <li className="hover:underline cursor-pointer">Payments</li>
              <li className="hover:underline cursor-pointer">Shipping</li>
              <li className="hover:underline cursor-pointer">Cancellation & Returns</li>
              <li className="hover:underline cursor-pointer">FAQ</li>
            </ul>
          </section>

  
          <section>
            <h2 className="text-[#878787] mb-3 font-normal">CONSUMER POLICY</h2>
            <ul className="space-y-1.5 font-semibold text-[12px]">
              <li className="hover:underline cursor-pointer">Terms Of Use</li>
              <li className="hover:underline cursor-pointer">Privacy</li>
              <li className="hover:underline cursor-pointer">Sitemap</li>
              <li className="hover:underline cursor-pointer">Grievance Redressal</li>
              <li className="hover:underline cursor-pointer">EPR Compliance</li>
              <li className="hover:underline cursor-pointer leading-tight">FSSAI Food Safety Connect App</li>
            </ul>
          </section>

         
          <section>
            <h2 className="text-[#878787] mb-3 font-normal">SOCIAL</h2>
            <ul className="space-y-1.5 font-semibold text-[12px]">
              <li className="hover:underline cursor-pointer">Facebook</li>
              <li className="hover:underline cursor-pointer">Instagram</li>
              <li className="hover:underline cursor-pointer">Twitter</li>
              <li className="hover:underline cursor-pointer">YouTube</li>
            </ul>
          </section>
        </div>

    
        <div className="hidden md:block border-l border-[#454d5e] h-36 mx-4"></div>

     
        <div className="md:col-span-4 grid grid-cols-1 md:grid-cols-2 gap-6 text-[11px] leading-relaxed">
       
          <section>
            <h2 className="text-[#878787] mb-3 font-normal">Mail Us:</h2>
            <address className="not-italic text-white">
              Flipkart Internet Private Limited,<br />
              Buildings Alyssa, Begonia &<br />
              Clove Embassy Tech Village,<br />
              Outer Ring Road, Devarabeesanahalli Village,<br />
              Bengaluru, 560103,<br />
              Karnataka, India
            </address>
          </section>

        
          <section>
            <h2 className="text-[#878787] mb-3 font-normal">Registered Office Address:</h2>
            <address className="not-italic text-white">
              Flipkart Internet Private Limited,<br />
              Buildings Alyssa, Begonia &<br />
              Clove Embassy Tech Village,<br />
              Outer Ring Road, Devarabeesanahalli Village,<br />
              Bengaluru, 560103,<br />
              Karnataka, India<br />
              CIN : U51109KA2012PTC066107<br />
              Telephone: <span className="text-[#2874f0] font-semibold">044-45614700</span>
            </address>
          </section>
        </div>
      </div>

    
      <div className="max-w-[1440px] mx-auto pt-6 flex flex-col md:flex-row justify-between items-center text-[14px]">
        <div className="flex gap-10 items-center">
          <div className="flex items-center gap-2 cursor-pointer">
            <span className="text-[#ff9f00] text-lg">💼</span>
            <span className="hover:underline">Become a Seller</span>
          </div>
          <div className="flex items-center gap-2 cursor-pointer">
            <span className="text-[#ff9f00] text-lg">⭐</span>
            <span className="hover:underline">Help Center</span>
          </div>
          <div className="text-white hidden lg:block">
            © 2020-2025 Shopsy.in
          </div>
        </div>

        <div className="mt-4 md:mt-0">
          <img 
            src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/payment-method-c454fb.svg" 
            alt="Payment Methods" 
            className="h-5"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;