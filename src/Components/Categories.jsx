import AOS from "aos";
import "aos/dist/aos.css";
import axios from "axios";
import { useEffect, useState } from "react";
import Brands from "./Brands";

const Categories = () => {
  const [categories, setCategories] = useState(null);
//   A function to get the categories
  const getCategories = async () => {
    try {
      const result = await axios.get("https://automotive-zone-backend.vercel.app/categories");
      const data = await result.data;
      setCategories(data);
    } catch (error) {
      console.log(error);
    }
  };
//   getCategories();

  useEffect(() => {
    getCategories();
    AOS.init();
  }, []);

  return (
    <div className="lg:w-full bg-red-400 bg-slider-2 bg-center bg-fixed bg-cover opacity-1 py-20">
      <h1 data-aos ='zoom-in'  className="dark:text-white text-center py-5 lg:pb-5 text-3xl md:text-5xl lg:text-7xl text-[#00A4EF]">
        Brands Category 
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-5 lg:gap-y-5 gap-x-10 px-5 py-10 md:py-5 ">
        {categories?.map((category)=><Brands key={category?._id} category={category}></Brands>)}
      </div>
    </div>
  );
};

export default Categories;
