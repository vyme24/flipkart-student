import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

const OfferBanner = () => {
  const scrollRef = useRef(null); 

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className=" container mx-auto py-4">
      <div className=" px-4 mx-2 flex gap-4">

        <div className="bg-white rounded shadow-sm p-4 w-[1010px] relative">
          <h2 className="text-lg font-semibold mb-4">
            Top Deals
          </h2>

        
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10
                       w-10 h-20 rounded bg-white shadow  flex items-center justify-center"
          >
            <ChevronLeft/>
          </button>

       
          <button
            onClick={scrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10
                      w-10 h-20 rounded bg-white shadow  flex items-center justify-center"
          >
             <ChevronRight/>
          </button>

         
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-hidden scroll-smooth"
          >

            <div className="min-w-[150px] text-center p-3 rounded hover:shadow-md cursor-pointer">
              <img src="https://rukminim2.flixcart.com/image/120/120/xif0q/monitor/p/w/w/-original-imahg9bfku8q2neg.jpeg?q=80" alt="" className="mx-auto h-[120px] object-contain mb-2" />
              <p className="text-sm text-gray-700">Monitors</p>
              <p className="font-semibold text-sm">From ₹6,599</p>
            </div>

           <div className="min-w-[150px] text-center p-3 rounded hover:shadow-md cursor-pointer">
              <img
                src="https://rukminim2.flixcart.com/image/120/120/xif0q/monitor/w/i/f/-original-imahagy2cefszqgy.jpeg?q=80"
                alt=""
                className="mx-auto h-[120px] object-contain mb-2"
              />
              <p className="text-sm text-gray-700">Monitor</p>
              <p className="font-semibold text-sm">From ₹8,279</p>
            </div>

             <div className="min-w-[150px] text-center p-3 rounded hover:shadow-md cursor-pointer">
              <img
                src="https://rukminim2.flixcart.com/image/120/120/xif0q/projector/x/s/t/i9-pro-max-fhd-1080p-e03i31-10-e03i31-led-projector-egate-original-imahgxvbyhh7uejw.jpeg?q=90"
                alt=""
                className="mx-auto h-[120px] object-contain mb-2"
              />
              <p className="text-sm text-gray-700">Projector</p>
              <p className="font-semibold text-sm">From ₹6,990</p>
            </div>

               <div className="min-w-[150px] text-center p-3 rounded hover:shadow-md cursor-pointer">
              <img
                src="https://rukminim2.flixcart.com/image/120/120/kcf4lu80/speaker/mobile-tablet-speaker/h/u/f/srs-xb23-sony-original-imaftk66vjxp86h5.jpeg?q=90"
                alt=""
                className="mx-auto h-[120px] object-contain mb-2"
              />
              <p className="text-sm text-gray-700">Best Selling Speakers</p>
              <p className="font-semibold text-sm">From ₹499</p>
            </div>

            <div className="min-w-[150px] text-center p-3 rounded hover:shadow-md cursor-pointer">
              <img
                src="https://rukminim2.flixcart.com/image/120/120/k3rmm4w0/point-shoot-camera/f/n/v/kids-point-and-shoot-digital-camera-point-and-shoot-kids-point-original-imafknpazf7dhses.jpeg?q=90"
                alt=""
                className="mx-auto h-[120px] object-contain mb-2"
              />
              <p className="text-sm text-gray-700">Mirrorless Cameras</p>
              <p className="font-semibold text-sm">Shop Now</p>
            </div>

             <div className="min-w-[150px] text-center p-3 rounded hover:shadow-md cursor-pointer">
              <img
                src="https://rukminim2.flixcart.com/image/120/120/xif0q/smartwatch/5/v/s/-original-imagxrhetgfuebnn.jpeg?q=90"
                alt=""
                className="mx-auto h-[120px] object-contain mb-2"
              />
              <p className="text-sm text-gray-700">Smartwatches</p>
              <p className="font-semibold text-sm">From ₹1,399</p>
            </div>


            <div className="min-w-[150px] text-center p-3 rounded hover:shadow-md cursor-pointer">
              <img
                src="https://rukminim2.flixcart.com/image/120/120/l58iaa80/headphone/k/z/m/nord-buds-ce-oneplus-original-imagfyk4hyvgg6ze.jpeg?q=90"
                alt=""
                className="mx-auto h-[120px] object-contain mb-2"
              />
              <p className="text-sm text-gray-700">True Wireless</p>
              <p className="font-semibold text-sm">Grab Now</p>
            </div>
  <div className="min-w-[150px] text-center p-3 rounded hover:shadow-md cursor-pointer">
              <img
                src="https://rukminim2.flixcart.com/image/120/120/l58iaa80/headphone/k/z/m/nord-buds-ce-oneplus-original-imagfyk4hyvgg6ze.jpeg?q=90"
                alt=""
                className="mx-auto h-[120px] object-contain mb-2"
              />
              <p className="text-sm text-gray-700">True Wireless</p>
              <p className="font-semibold text-sm">Grab Now</p>
            </div>
  <div className="min-w-[150px] text-center p-3 rounded hover:shadow-md cursor-pointer">
              <img
                src="https://rukminim2.flixcart.com/image/120/120/l58iaa80/headphone/k/z/m/nord-buds-ce-oneplus-original-imagfyk4hyvgg6ze.jpeg?q=90"
                alt=""
                className="mx-auto h-[120px] object-contain mb-2"
              />
              <p className="text-sm text-gray-700">True Wireless</p>
              <p className="font-semibold text-sm">Grab Now</p>
            </div>
  <div className="min-w-[150px] text-center p-3 rounded hover:shadow-md cursor-pointer">
              <img
                src="https://rukminim2.flixcart.com/image/120/120/l58iaa80/headphone/k/z/m/nord-buds-ce-oneplus-original-imagfyk4hyvgg6ze.jpeg?q=90"
                alt=""
                className="mx-auto h-[120px] object-contain mb-2"
              />
              <p className="text-sm text-gray-700">True Wireless</p>
              <p className="font-semibold text-sm">Grab Now</p>
            </div>
  <div className="min-w-[150px] text-center p-3 rounded hover:shadow-md cursor-pointer">
              <img
                src="https://rukminim2.flixcart.com/image/120/120/l58iaa80/headphone/k/z/m/nord-buds-ce-oneplus-original-imagfyk4hyvgg6ze.jpeg?q=90"
                alt=""
                className="mx-auto h-[120px] object-contain mb-2"
              />
              <p className="text-sm text-gray-700">True Wireless</p>
              <p className="font-semibold text-sm">Grab Now</p>
            </div>

            

          </div>
        </div>

        <div>
          <img
            src="https://rukminim2.flixcart.com/www/270/380/promos/26/09/2023/6c3c5fe2-c236-4fa2-8d97-595e1e01da01.jpg?q=90"
            alt=""
            className=" rounded h-80 w-60"
          />
        </div>

      </div>
    </div>
  );
};

export default OfferBanner;
