import AboutUs from "../../Components/AboutUs";
import Categories from "../../Components/Categories";
import ContactUs from "../../Components/ContactUs";
import Footer from "../../Components/Footer";
import Slider from "../../Components/Slider";



const HomePage = () => {
    return (
        <div>
          <Slider></Slider>
          <AboutUs></AboutUs>
          <Categories></Categories>
          <ContactUs></ContactUs>
          <Footer></Footer>
        </div>
    );
};

export default HomePage;