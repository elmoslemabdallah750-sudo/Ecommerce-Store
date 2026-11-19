import { Swiper, SwiperSlide } from "swiper/react";
import "../bages/home.css";
// import "swiper/css";
// import "swiper/css/pagination";
// import "swiper/css/navigation";
import Banner from "../../img/banner_Hero1.jpg";
import Banner2 from "../../img/banner_Hero2.jpg";
import Banner3 from "../../img/banner_Hero3.jpg";
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

export default function MySlider() {
  return (
    <div className="myslider">
      <div className="container">
        <Swiper
        spaceBetween={20}
        centeredSlides={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        
          <SwiperSlide className="swiper-slide ">
            
              <div className="discribtion">
                <p>NtROUCIMG THE NEW</p>
                <h2>Microsoft Box <br/>360 Controller</h2>
                <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                <button className="ptn" >show Now</button>
              </div>
              <img src={Banner} alt="img" />
        
          </SwiperSlide>
          <SwiperSlide className="swiper-slide ">
            
              <div className="discribtion">
                <p>NtROUCIMG THE NEW</p>
                <h2>Microsoft Box <br/>360 Controller</h2>
                <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                <button className="ptn" >show Now</button>
              </div>
              <img src={Banner2} alt="img" />
            
          </SwiperSlide>
          <SwiperSlide className="swiper-slide ">
            
              <div className="discribtion">
                <p>NtROUCIMG THE NEW</p>
                <h2>Microsoft Box <br/>360 Controller</h2>
                <p>Windows Xp/10/7/8 Ps3, Tv Box</p>
                <button className="ptn" >show Now</button>
              </div>
              <img src={Banner3} alt="img" />
           
          </SwiperSlide>
          
        </Swiper>
      </div>
    </div>
  );
}
