import axios from "axios";
import { useEffect, useState } from "react";
import Brands from "./Brands";

const Categories = () => {
  const [categories, setCategories] = useState(null);
//   A functio
  const getCategories = async () => {
    try {
      const result = await axios.get("http://localhost:3000/categories");
      const data = await result.data;
      setCategories(data);
    } catch (error) {
      console.log(error);
    }
  };
//   getCategories();

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <div className="lg:h-screen bg-red-400 bg-slider-2 bg-center bg-fixed bg-cover opacity-1">
      <h1 className="text-center py-5 lg:py-1 text-3xl md:text-5xl lg:text-7xl text-[#00A4EF]">
        Brands Category {categories?.length}
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-2 md:gap-y-5 lg:gap-y-5 gap-x-10 px-5 py-10 md:py-5 ">
        {categories?.map((category)=><Brands key={category?._id} category={category}></Brands>)}
      </div>
    </div>
  );
};

export default Categories;
