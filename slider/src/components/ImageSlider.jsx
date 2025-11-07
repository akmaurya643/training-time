
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './ImageSlider.css';

// import required modules
import { Pagination } from 'swiper/modules';

const images = ["https://images.unsplash.com/photo-1735293720962-3afd41492064?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600",
  "https://images.unsplash.com/photo-1760405253566-bad204017cc3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600",
  "https://images.unsplash.com/photo-1762247420733-af349e90ade5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1332"]

  
export default function ImageSlider() {
  return (
    <>
      <div className="imgBox">
        <Swiper
          slidesPerView={'auto'}
          centeredSlides={true}
          spaceBetween={10}
          pagination={{
            clickable: true,
          }}

          modules={[Pagination,]}
          className="mySwiper"
        >
          {images.map((district, index) => (
            <SwiperSlide key={index}>
              <img src={district} alt="" />
            </SwiperSlide>
          ))}



        </Swiper>
      </div>
    </>
  );
}

