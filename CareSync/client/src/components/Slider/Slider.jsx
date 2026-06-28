import React from 'react'
import {Swiper, SwiperSlide} from 'swiper/react';
import {Autoplay} from 'swiper/modules'
import 'swiper/css';
//images
import Banner1 from '../../assets/Banner1.png'
import Banner2 from '../../assets/Banner2.png'
import Banner3 from '../../assets/Banner3.png'
import './Slider.css';
const Slider = () => {
    const images = [Banner1, Banner2, Banner3];
  return (
    <>
    <Swiper modules={[Autoplay]}
    slidesPerView={1}
    loop={true}
    autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
    >
      {images.map((image, index) => (
        <SwiperSlide key={index}>
          <img src={image} alt= "bannerimages" style={{width: "100%", height: "600px"}}/>
        
        
        
        </SwiperSlide>
      ))}
    </Swiper>
    </>
  )
} 

export default Slider

