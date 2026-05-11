


import axios from "axios";
import React, { useEffect, useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import MainSlider from "../MainSlider/MainSlider";

export default function Categories() {
  const [apiCategories, setApiCategories] = useState([]);

  async function fetchCategories() {
    try {
      const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/categories"
      );
      setApiCategories(data.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
  
<div>

<MainSlider/>


    <div className="py-10 px-4 bg-gray-50">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        Shop by Categories
      </h2>

      <Swiper
        slidesPerView={5}
        spaceBetween={10}
        pagination={{ clickable: true }}
        // modules={[Pagination]}
        breakpoints={{
          320: { slidesPerView: 2 },
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
        }}
        className="mySwiper"
      >
        {apiCategories.map((cat) => (
          <SwiperSlide key={cat._id}>
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-4 flex flex-col items-center justify-center hover:scale-105">
              
              <img
                src={cat.image}
                alt={cat.name}
                className="h-24 w-24 object-cover rounded-full border"
              />

              <h3 className="mt-3 text-sm font-semibold text-gray-700 text-center">
                {cat.name}
              </h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>



</div>





  );
}


