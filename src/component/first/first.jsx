

import { Swiper, SwiperSlide } from 'swiper/react';
import { FaArrowRightLong } from "react-icons/fa6";
import 'swiper/css';
import {  Pagination, A11y } from 'swiper/modules';
import 'swiper/css/scrollbar';
import "./style.css";  
import 'swiper/css/pagination';

import "./style.css"

function First (){
return (
    <>
     <Swiper
     modules={[ Pagination, A11y]}
      spaceBetween={50}
      slidesPerView={1}
          
        pagination={{ clickable: true }}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
>

      <SwiperSlide>   
           <div className="main3">
        <div className="main4">
            <h3>The Rise of Specialized<br/> Gaming Controllers</h3>
           <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Similique illum odio obcaecati?</p>
<button className="join">
  Join now
  <span className="icon-default">
    <FaArrowRightLong />
  </span>
</button>
     </div>
      </div>
      </SwiperSlide>
      <SwiperSlide>
             <div className="main7">
        <div className="main4">
            <h3>The Rise of Specialized<br/> Gaming Controllers</h3>
           <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Similique illum odio obcaecati?</p>
<button className="join">
  Join now
  <span className="icon-default">
    <FaArrowRightLong />
  </span>
</button>
     </div>
      </div>
      </SwiperSlide>
 

     <SwiperSlide>
             <div className="main8">
        <div className="main4">
            <h3>The Rise of Specialized<br/> Gaming Controllers</h3>
           <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Similique illum odio obcaecati?</p>
<button className="join">
  Join now
  <span className="icon-default">
    <FaArrowRightLong />
  </span>
</button>
     </div>
      </div>
      </SwiperSlide>
    </Swiper>
    
    </>
)
}

export default First;