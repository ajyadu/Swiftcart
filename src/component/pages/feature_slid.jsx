import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import './feature_slide.css';

function FeatureSlide() {
    return(
        <>
        <div className="feature-slideSection">
            <div className="container-fluid">
                <h2 style={{ fontSize: '35px', fontWeight: '600' }}>Feature Categories </h2>
                <Swiper
          slidesPerView={3}
          spaceBetween={30}
          navigation={true}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          modules={[Navigation, Pagination, Autoplay]}
          className="feature-slider"
        >
            <SwiperSlide>
                <div className="slide item1">
                   <div className="info">
                    <img src="https://png.pngtree.com/png-vector/20230728/ourmid/pngtree-milk-clipart-dairy-products-icon-png-image_6811757.png " alt="Category 1" />
                    <h5 style={{  fontSize: "18px", fontWeight: "600", textAlign: "center" }}>Dairy product</h5>
                   </div>

                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="slide item2" style={{ backgroundColor: "#E8D1E0"    }}>
                    <img src="https://img-cdn.misfitsmarket.com/melodious-taiyaki-9pkr2z/aH6BNUMqNJQqILDE_20240730_Assortment_4_Fill.jpg" alt="Category 2" />
                    <h5>Grocery product </h5>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="slide item3" style ={{ backgroundColor: "#FFFFFF" }}>
                    <img src="https://static.vecteezy.com/system/resources/thumbnails/004/289/870/small/vegetables-and-fruits-on-white-background-photo.jpg" alt="Category 3" />
                    <h5>Fresh product</h5>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="slide item4" style ={{ backgroundColor: "#FFFFFF" }}>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQutW8nmEL2UjTHfa7UNOpzXIjJNlZSB5FyQ&s" alt="Category 4" />
                    <h5> Fasion & Lifestyle</h5>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="slide item5" style ={{ backgroundColor: "#FFF3F1" }}>
                    <img src="https://etimg.etb2bimg.com/thumb/msid-94140659,width-1200,height-900,resizemode-4/.jpg" alt="Category 5" />
                    <h5>Electronics</h5>
                </div>
            </SwiperSlide>
        </Swiper>
            </div>
         
        </div>
        </>
    )
}

export default FeatureSlide