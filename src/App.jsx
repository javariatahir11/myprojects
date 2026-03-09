

import Blog from "./component/blog/blog"
import Contant from "./component/contant/contant"
import First from "./component/first/first"
import Footer from "./component/Footer/footer"
import Header from "./component/header/header"
import Home from "./component/Home/home"
import Later from "./component/Latest/later"
import Portfolio from "./component/portfolio/portfolio"
import Portfolios from "./component/portfolios/portfolios"

import Product from "./component/product/product"
import Products from "./component/products/products"
import Second from "./component/second/second"
import Slider from "./component/slider/slider"
import About from "./component/Text/about"
import Title from "./component/Title/title"
import WeeklyDeals from "./component/WeeklyDeals/weeklydeals"










function App() {
  return (
    <>
     <Header/>
     <First/>
     <Portfolio/>
     <Products/>
     <Second/>
     <Product/>
    <Portfolios/>
    <Home/>
    <WeeklyDeals/>
    <Title/>
    <Slider/>
    <Contant/>
    <About/>
    <Later/>
    <Blog/>
    <Footer/>
    </>
  )
}

export default App
