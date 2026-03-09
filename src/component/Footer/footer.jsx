import "./style.css"
import { FaFacebookF, FaInstagram, FaTwitter, FaTiktok , FaCcVisa} from "react-icons/fa";
import { IoGameController } from "react-icons/io5";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

       
        <div className="footer-brand">
          <h2> <IoGameController /> GEARnix</h2>
          <p>
            Enhance your gaming experience with precision-engineered gear that
            pushes the limits of performance.
          </p>
          <div className="social-icons">
           <span> <FaFacebookF /></span>
            <span><FaInstagram /></span>
            <span><FaTwitter /></span>
           <span> <FaTiktok /></span>
          </div>
        </div>

     
        <div className="footer-links">
          <h3>Let Us Help</h3>
          <ul>
            <li>Track My Order</li>
            <li>Cancel My Order</li>
            <li>Return My Order</li>
            <li>Search</li>
          </ul>
        </div>

      
        <div className="footer-links">
          <h3>Our Policies</h3>
          <ul>
            <li>Shipping & Delivery</li>
            <li>Returns & Cancellations</li>
            <li>Terms & Conditions</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

     
        <div className="footer-links">
          <h3>My Account</h3>
          <ul>
            <li>Help and advice</li>
            <li>Shipping & Returns</li>
            <li>Terms and conditions</li>
            <li>Refund Policy</li>
          </ul>
        </div>

      
        <div className="footer-newsletter">
          <h3>Newsletters</h3>
          <div className="newsletter-input">
            <input type="email" placeholder="Enter Your Email" />
            <button>Submit</button>
          </div>

          <h3>Payments</h3>
         
        </div>

      </div>
    </footer>
  );
}

export default Footer;
