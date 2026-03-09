
import "./style.css"
import {  FaArrowRightLong } from "react-icons/fa6";
import  LaterData from "./later.data"
function Later () {
  return (
    <div className="laters">
      {LaterData.map((item) => (
        <div className="later">
            <div className="card4">
              <div className="imgaes">
                <img src={item.images}/>
              </div>
              <div className="text9">
               <p>{item.text}</p>
               <h4>{item.title}</h4> 
              <button>
                 Read More
              <span className="btn-icon"><FaArrowRightLong /></span>
             </button>
              </div>
            </div>
       
        </div>
      ))}
    </div>
  );
}

export default Later;
