



import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import mainSlider_1 from "../images/slider-image-1.jpeg";
import mainSlider_2 from "../images/slider-image-2.jpeg";
import mainSlider_3 from "../images/slider-image-3.jpeg";
import mainSlider_4 from "../images/grocery-banner.png";
import mainSlider_5 from "../images/grocery-banner-2.jpeg";

export default function MainSlider() {
  
const slidesmap = [mainSlider_1, mainSlider_2, mainSlider_3];


  
    const slides = [
  {
    main: mainSlider_1,
    side1: mainSlider_2,
    side2: mainSlider_5,
  },
  {
    main: mainSlider_2,
    side1: mainSlider_5,
    side2: mainSlider_1,
  },
];
  
  
    return (
    <div className="container mx-auto px-4 py-6">
      
      <div className="flex flex-col lg:flex-row gap-4">
        
       
        <div className="w-full lg:w-2/3">
          <Swiper
            spaceBetween={10}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            modules={[Pagination, Autoplay]}
            className="rounded-2xl overflow-hidden shadow-lg"
          >
           

  {slides.map((slide, i) => (
<>

{slidesmap.map((img, i) => (
  <SwiperSlide key={i}>
    <div className="h-[250px] md:h-[350px] lg:h-[400px]">
      <img
        src={img}
        alt="slider"
        className="w-full h-full object-cover rounded-lg"
      />
    </div>
  </SwiperSlide>
))}



</>



))}





          </Swiper>
        </div>

        {/* RIGHT SIDE (BANNERS) */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4">
          <img
            src={mainSlider_1}
            alt=""
            className="w-full h-[190px] object-cover rounded-2xl shadow-md hover:scale-105 transition duration-300"
          />

          <img
            src={mainSlider_5}
            alt=""
            className="w-full h-[190px] object-cover rounded-2xl shadow-md hover:scale-105 transition duration-300"
          />
        </div>

      </div>
    </div>
  );
}