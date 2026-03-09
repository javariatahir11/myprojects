import "./style.css";
import { IoGameController } from "react-icons/io5";
import { IoSearchSharp } from "react-icons/io5";
import { IoMdContact } from "react-icons/io";
import { FaRegStar } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import { FaShoppingCart } from "react-icons/fa";
function Header() {
  return (
    <>
      <header className="navbar ">
        
      
        <div className="logo ">
          <h2> <IoGameController /> GEARNIX</h2>
        </div>

       
        <ul className=" main">
         <li className="dropdown">
         Home <span><IoIosArrowDown /></span>
    <ul className="dropdown-menu">
      <li>Homepage Gearnix 01</li>
      <li>Homepage Gearnix 02</li>
      <li>Homepage Gearnix 03</li>
      <li>Homepage Gearnix 04</li>
      <li>Homepage Gearnix 05</li>
     <li>Homepage Gearnix 06</li>
      
    </ul>
  </li>
          <li>Shop <span><IoIosArrowDown /></span></li>
          <li>Product <span><IoIosArrowDown /></span></li>
        
          <li className="dropdown">
  Pages <span><IoIosArrowDown /></span>
    <ul className="dropdown-menu">
      <li>Contact Us</li>
      <li>About Us</li>
      <li>FAQs Page</li>
      <li>Store Locations</li>
      <li>404 Page</li>
      <li>Store Direction</li>
      <li>Testimonial</li>
      <li>Wishlist</li>
      <li>My Account</li>
      <li>Order Tracking</li>
      <li>Checkout</li>
    </ul>
  </li>

                  <li className="dropdown">
      Blog <span><IoIosArrowDown /></span>
    <ul className="dropdown-menu">
      <li>Blog Layout</li>
      <li>Post Layout</li>
      <li>Blog Style</li>
      <li>Blog Format</li>
     
    </ul>
  </li>
        </ul>

     
       <div className="main1">
  <span className="icon">
    <IoSearchSharp />
  </span>

  <span className="icon">
    <IoMdContact />
  </span>

  <div className="main2 icon">
    <FaRegStar />
    <span>0</span>
  </div>

  <div className="main2 icon">
    <FaShoppingCart />
    <span>0</span>
  </div>
</div>

      </header>





      
    </>
  );
}

export default Header;
