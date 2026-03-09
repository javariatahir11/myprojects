import "./style.css";
import sliderData from "./slider.data";
import { FaQuoteLeft } from "react-icons/fa";



function Slider() {
  return (
    <div className="slider">
      {sliderData.map((item) => (
        <div className="slide">
            
        <div className="images">
          
           <img src={item.image}/>
        </div>
         <div className="text8">
            <span><FaQuoteLeft /></span>
             <h3>{item.title}</h3>
          <h5>{item.text}</h5>
          <p>{ item.Paragraph}</p>
         </div>
        </div>
      ))}
    </div>
  );
}

export default Slider;
