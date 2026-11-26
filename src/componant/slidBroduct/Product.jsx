import React from "react";
import "./slidProdct.css";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import './slidProdct.css';
import SlidProdect from './SlidProdect';
const Product = ({title, data = []}) => {
  const displayData = data.length > 0 && data.length < 8 ? [...data, ...data, ...data] : data;

  return (
    <div className="produt-page">
      <div className="TopProduct">
        <h2>{title}</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ratione,
          libero?
        </p>
      </div>
      <Swiper
        centeredSlides={false}
        loop={displayData.length > 5}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
        breakpoints={{
          320: {
            slidesPerView: 2,
            spaceBetween: 10,
          },
          640: {
            slidesPerView: 3,
            spaceBetween: 15,
          },
          992: {
            slidesPerView: 4,
            spaceBetween: 20,
          },
          1200: {
            slidesPerView: 5,
            spaceBetween: 20,
          },
          1440: {
            slidesPerView: 6,
            spaceBetween: 20,
          },
        }}
      >
        {displayData.map((item, index) => (
          <SwiperSlide className="swiperSlider" key={`${item.id}-${index}`}>
            <SlidProdect data={item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Product;
