import portfoliosData from "./portfolios.data";
import "./style.css";
import { FaPlay ,FaArrowRight} from "react-icons/fa";

function Portfolios() {
  return (
    <section className="portfolio-section">
      <div className="container">
        {portfoliosData.map((item) => (
          <div className="card">
         
            <div
              className="card-left"
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className="play-btn" >
            <a href="https://youtu.be/waLvNC2yPWg">    <FaPlay size={30} color="#fff" /></a>
              </div>
            </div>

          
            <div className="card-right">
              <div className="text-content">
                <h2>{item.title}</h2>
                <p>{item.description}</p>
               <div className="kk">
                 <h2 className="price">{item.price}</h2>
               <button className="btn1">
                Buy Now
  <span className="btn-icon1"><FaArrowRight /></span>
</button>
              </div>
            </div>
          </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Portfolios;
