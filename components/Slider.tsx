"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import slider1 from "../assets/try.jpg";
import Image from 'next/image';

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../app/globals.css";

export default function HeroSlider() {
  return (
    <Swiper
      className="w-full relative"
      modules={[Autoplay, Navigation, Pagination]}
      spaceBetween={20}
      slidesPerView={1}
      navigation
      pagination={{ clickable: true }}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      loop={true}
    >
      <SwiperSlide>
        <div className="w-full">
          <div className="w-full h-[340px] md:h-[460px] lg:h-[520px] overflow-hidden relative">
            <Image src={slider1} alt="Slider 1" fill className="object-cover" />
          </div>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="w-full">
          <div className="w-full h-[340px] md:h-[460px] lg:h-[520px] overflow-hidden relative">
            <Image src={slider1} alt="Slider 2" fill className="object-cover" />
          </div>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="w-full">
          <div className="w-full h-[340px] md:h-[460px] lg:h-[520px] overflow-hidden relative">
            <Image src={slider1} alt="Slider 3" fill className="object-cover" />
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
}