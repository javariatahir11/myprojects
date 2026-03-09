


import "./style.css";
import img from "./img-2-10.png"
import { FaArrowRightLong } from "react-icons/fa6";
function WeeklyDeals() {
  return (
    <div className="deals">
      <div className="deals-left">
        <h1>Weekly Deals</h1>
        <p>
          Don't Miss Out - Gear Up for Victory with This Week's Unmissable Deals!
        </p>

        <div className="timer">
          <div>
            <h2>03</h2>
            <span>Days</span>
          </div>
          <div>
            <h2>16</h2>
            <span>Hours</span>
          </div>
          <div>
            <h2>30</h2>
            <span>Mins</span>
          </div>
          <div>
            <h2>54</h2>
            <span>Secs</span>
          </div>
        </div>

        <button className="btn">
          Read More
         <span className="btn-icon"><FaArrowRightLong /></span>
         </button>

      </div>

      <div className="deals-right">
        <img src={img}/>
      </div>
    </div>
  );
}

export default WeeklyDeals;