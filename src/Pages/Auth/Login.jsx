import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import Header2 from '../../Components/Header2';
import { useLoginMutation } from '../../services/authService';

const Login = () => {
    const [email,SetEmail] = useState("");
    const [password,SetPassword] = useState("");
   const [loginAccount, {isLoading, isError, isSuccess, error, data}]  = useLoginMutation();

   useEffect(() => {
    if(isSuccess && data ){
      console.log(data)
      toast.success("Login Successfull");
      localStorage.setItem("token",data.token)
    }
    if(isError){
      console.log(error.data)
      toast.error(error.data)
    }

   },[isLoading, isError, isSuccess, error, data]);

    const HandleSubmit = async(e) => {
         e.preventDefault();
       
         if(email ==="" && password ===""){
        alert("fill email and password");
        return;
         }
        await loginAccount({username:email,password:password}).unwrap();
        
       

    }


  return (


 <>
    <Header2/>
    

    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4">
      <div className="flex flex-col md:flex-row w-full max-w-[670px] min-h-[520px] bg-white rounded-sm shadow-2xl overflow-hidden">
        <div className="w-full md:w-[40%] bg-[#2874F0] p-10 flex flex-col justify-between text-white">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Login</h2>
            <p className="text-lg text-gray-200 leading-relaxed">
              Get access to your Orders, Wishlist and Recommendations
            </p>
          </div>
          
          <div className="flex justify-center">
            <img 
              src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/login_img_c4a81e.png" 
              alt="Login illustration" 
              className="w-full object-contain max-h-[150px]"
            />
          </div>
        </div>

        <div className="w-full md:w-[60%] p-10 flex flex-col relative">
          <form className="space-y-8" onSubmit={HandleSubmit}>
            <div className="relative">
              <input
                type="text"
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#2874F0] transition-colors peer bg-transparent"
                placeholder=" "
                id="username"
                onKeyUp={(e) => SetEmail(e.target.value)}
              />
              <label 
                htmlFor="username" // Fixed to match id
                className="absolute left-0 top-2 text-gray-500 pointer-events-none transition-all duration-200 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#2874F0] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs"
              >
                Enter Email/Mobile number
              </label>
            </div>
            <div className="relative">
              <input
                type="password" // Changed from "text" to "password"
                className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#2874F0] transition-colors peer bg-transparent"
                placeholder=" "
                id="password"
                     onKeyUp={(e) => SetPassword(e.target.value)}
           
              />
              <label 
                htmlFor="password" // Fixed to match id
                className="absolute left-0 top-2 text-gray-500 pointer-events-none transition-all duration-200 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#2874F0] peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs"
              >
                Password
              </label>
            </div>

            <p className="text-[12px] text-gray-500 leading-tight">
              By continuing, you agree to Flipkart's{' '}
              <a href="#" className="text-[#2874F0]">Terms of Use</a> and{' '}
              <a href="#" className="text-[#2874F0]">Privacy Policy</a>.
            </p>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#FB641B] text-white py-3 rounded-sm font-semibold shadow-sm hover:shadow-md transition-shadow uppercase tracking-wide"
            >
            {isLoading ? "Loading..." : "Login"}
            </button>
          </form>

          <div className="mt-auto text-center">
            <a 
              href="#" 
              className="text-[#2874F0] text-sm font-semibold hover:underline"
            >
              New to Flipkart? Create an account
            </a>
          </div>
        </div>
      </div>
    </div>

     </>
  );
};

export default Login; 