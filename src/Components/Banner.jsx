import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

const Banner = ( ) =>{
    return(
        <>
        <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper container mx-auto"
      >
        <SwiperSlide><img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/74f0ad81e44e6e6f.jpg?q=60" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/c171e9e2c0b3c99d.png?q=60" alt="" /> </SwiperSlide>
        <SwiperSlide><img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/66faf3950cda0b7a.png?q=60" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/1f9c9ad24c2bc37b.jpg?q=60" alt="" /></SwiperSlide>
        <SwiperSlide><img src="https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/0b4908bb124aac29.png?q=60" alt="" /></SwiperSlide>
       
      </Swiper>
    </>
  );

    
}
export default Banner