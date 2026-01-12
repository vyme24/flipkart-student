import Header2 from "../../Components/Header2";
const Register = () => {
  return (
    <>
    <Header2/>
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white rounded shadow-lg flex flex-col md:flex-row">
       
        <div className="hidden md:flex flex-col justify-between bg-[#2874f0] text-white p-10 md:w-2/5">
          <div>
            <h1 className="text-3xl font-bold">Looks like you're new here!</h1>
            <p className="mt-4 text-lg opacity-90">
              Sign up with your mobile number to get started
            </p>
          </div>
          
          <div className="mt-8">
            <img 
              src="https://static-assets-web.flixcart.com/www/linchpin/fk-cp-zion/img/login_img_c4a81e.png" 
              alt="Shopping Illustration" 
              className="w-full"
            />
          </div>
        </div>

        <div className="w-full md:w-3/5 p-8 md:p-10">
          <div className="max-w-md mx-auto">
            
    
            <div className="mb-6">
              <input
                type="tel"
                placeholder="Enter Mobile number"
                className="w-full py-3 px-1 border-b-2 border-gray-300 focus:border-blue-500 outline-none text-lg"
              />
            </div>

           
            <div className="mb-8 text-sm text-gray-600">
              <p>
                By continuing, you agree to Flipkart's{' '}
                <span className="text-blue-600 cursor-pointer">Terms of Use</span>{' '}
                and{' '}
                <span className="text-blue-600 cursor-pointer">Privacy Policy</span>
              </p>
            </div>

      
            <button className="w-full bg-[#fb641b] text-white font-bold py-3 rounded shadow hover:opacity-95 mb-4">
              CONTINUE
            </button>

       
            <button className="w-full bg-white text-blue-600 font-bold py-3 rounded shadow border border-gray-200 hover:bg-gray-50">
              Existing User? Log in
            </button>
            
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Register;