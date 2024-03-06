import { useEffect } from "react";
import AboutUs from "../../Components/AboutUs";
import Categories from "../../Components/Categories";
import ContactUs from "../../Components/ContactUs";
import Slider from "../../Components/Slider";
import AOS from "aos";
import "aos/dist/aos.css";


const HomePage = () => {
  useEffect(()=>{
    AOS.init();
  },[])
    return (
        <div>
          <Slider></Slider>
          <AboutUs></AboutUs>
          <Categories></Categories>
          <ContactUs></ContactUs>
        </div>
    );
};

export default HomePage;