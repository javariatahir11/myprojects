import "./style.css";
import PortfolioData from "./portfolio.data";

function Portfolio() {
  return (
<>
    <div className="aa2">
    <h2>SHOP BY CATEGORIES</h2>
    </div>
    <div className="aa">
      {PortfolioData.map((item) => (
        <div key={item.id} className={`aa1 ${item.bg}`}>
          <img src={item.img} />
          <h4>{item.title}</h4>
        </div>
      ))}
    </div>
    </>
  );
}

export default Portfolio;
