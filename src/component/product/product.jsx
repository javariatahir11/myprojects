import "./style.css";
import {FaHeart,FaEye,FaStar,FaRegStar,FaShoppingCart} from "react-icons/fa";
import productData from "./product.data";

function Product() {
   return ( 
        <div className="text3">
        {productData.map((product) => (
        <div className="product-card" key={product.id}>
          
        <div className="img-box">
        <img src={product.img} alt={product.name} className="img-main" />
        <img src={product.hoverImg} alt={product.name} className="img-hover" />
        </div>

          <h3>{product.name}</h3>

          <div className="icons">
            <button><FaHeart /> <p>Wishlist</p></button>
            <button><FaEye /> <p>View</p></button>
            <button><FaRegStar /> <p>Favorite</p></button>
            <button><FaShoppingCart /> <p>Add to Cart</p></button>
          </div>

          <div className="star">
          <span><FaStar /></span>
          <span><FaStar /></span>
          <span><FaStar /></span>
          <span><FaStar /></span>
          <span> <FaRegStar /></span>
          </div>

          <h4 className="price1">${product.price.toFixed(2)}</h4>
          </div>
      ))}
    </div>
  );
}

export default Product;
