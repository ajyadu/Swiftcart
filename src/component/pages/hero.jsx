import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import './hero.css';

 function Hero() {
    return(
        <div className="hero">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 3000 }}
        pagination={{ clickable: true }}
        navigation
        loop={true}
      >
        <SwiperSlide>
          <div className="slide slide1">
            
         
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="slide slide2">
            
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="slide slide3">
            
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="slide slide4">
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
    )
 }

 export default Hero