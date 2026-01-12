import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 font-sans">
      <div className="max-w-md w-full text-center">
        
        
        <div className="mb-6">
          <h1 className="text-7xl sm:text-8xl font-bold text-gray-900 tracking-tight">
            404
          </h1>
        </div>

  
        <div className="w-16 h-1 bg-blue-600 mx-auto mb-8"></div>

        
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4">
            Page Not Found
          </h2>
          
          <div className="mb-8">
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-4">
              Sorry, the page you're looking for doesn't exist or has been moved.
            </p>
            <p className="text-sm text-gray-500">
              Let's get you back to shopping.
            </p>
          </div>
        </div>

  
        <div className="mb-12">
          <Link
            to="/"
            className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3 text-base font-medium text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Go to Homepage
            <svg 
              className="w-5 h-5 ml-3" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M13 7l5 5m0 0l-5 5m5-5H6" 
              />
            </svg>
          </Link>
        </div>


        <div className="space-y-4">
          <p className="text-sm text-gray-500 mb-2">You can also:</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => window.history.back()}
              className="px-6 py-2 text-sm font-medium text-blue-600 border border-blue-600 hover:bg-blue-50 active:bg-blue-100 transition-colors duration-200"
            >
              Go Back
            </button>
            
            <Link
              to="/products"
              className="px-6 py-2 text-sm font-medium text-gray-700 border border-gray-300 hover:bg-gray-50 active:bg-gray-100 transition-colors duration-200"
            >
              Browse Products
            </Link>
          </div>
        </div>

        {/* Additional Help */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-2">Need help?</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 text-sm">
            <Link 
              to="/help" 
              className="text-blue-600 hover:text-blue-800 hover:underline"
            >
              Help Center
            </Link>
            <span className="hidden sm:inline text-gray-300">|</span>
            <Link 
              to="/contact" 
              className="text-blue-600 hover:text-blue-800 hover:underline"
            >
              Contact Support
            </Link>
            <span className="hidden sm:inline text-gray-300">|</span>
            <Link 
              to="/sitemap" 
              className="text-blue-600 hover:text-blue-800 hover:underline"
            >
              Site Map
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default NotFound;