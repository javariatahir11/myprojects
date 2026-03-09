import "./style.css";
import { FaTruck, FaUndo, FaPiggyBank, FaHeadset } from "react-icons/fa";

const Features = () => {
  return (
    <section className="features">
      <div className="feature-box">
        <div className="icon-circle">
          <FaTruck />
        </div>
        <h3>Free Shipping</h3>
        <p>
          Free Shipping to Make Your Shopping <br />
          Experience Seamless.
        </p>
      </div>

      <div className="feature-box">
        <div className="icon-circle">
          <FaUndo />
        </div>
        <h3>Return Policy</h3>
        <p>
          Flexible Returns to Ensure a <br />
          Positive Shopping Experience.
        </p>
      </div>

      <div className="feature-box">
        <div className="icon-circle">
          <FaPiggyBank />
        </div>
        <h3>Save Money</h3>
        <p>
          Shop Smarter and Save Big with <br />
          Our Money-Saving Solutions.
        </p>
      </div>

      <div className="feature-box">
        <div className="icon-circle">
          <FaHeadset />
        </div>
        <h3>Support 24/7</h3>
        <p>
          Unparalleled Support, Tailored to <br />
          Your Needs 24 Hours a Day.
        </p>
      </div>
    </section>
  );
};

export default Features;
