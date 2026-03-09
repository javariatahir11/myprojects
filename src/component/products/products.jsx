import "./style.css";
import { FaArrowRight } from "react-icons/fa6";
function Products() {
  return (
    <div className="products">

    
      <div className="card1">
        <p className="tag">PRIMAL</p>
        <h2>Agis Quantum<br />Headset</h2>
        
<button className="shop1">
  Shop Now <span className="icon"><FaArrowRight /></span>
</button>
      </div>

   
      <div className="card2">
        <p className="tag2">PRECISION</p>
        <h2>Nighthawk Pro<br />Gaming Mouse</h2>
              
<button className="shop">
  Shop Now <span className="icon"><FaArrowRight /></span>
</button>
      </div>

      
      <div className="card3">
        <p className="tag1">COMFORT</p>
        <h2>Hydra Ergonomic<br />Keyboard</h2>
       
<div className="button-container">
  <button className="shop2">
    Shop Now <span className="icon"><FaArrowRight /></span>
  </button>
</div>
      </div>

    </div>
  );
}

export default Products;
