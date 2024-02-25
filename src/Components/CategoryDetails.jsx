import {  NavLink, useParams } from "react-router-dom";
import Advertisement from "./Advertisement";
import { useEffect, useState } from "react";
import axios from "axios";
import './CategoryDetails.css';
import ProductDisplayCard from "./ProductDisplayCard";

const CategoryDetails = () => {
  const { name } = useParams();
  const [products, setProducts] = useState(null);
  const [categories,setCategories] = useState(null)

  const getCategoryProducts = async () => {
    try {
      const result = await axios.get(
        `http://localhost:3000/categories/${name}`
      );
      const products = await result.data;


      // Fetching categories data
      const allCategories = await axios.get(`http://localhost:3000/categories/`);
      const categories = await allCategories.data;
      console.log(categories);
 
      setProducts(products)
      setCategories(categories)
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(()=>{
    getCategoryProducts()
  },[name])

  return (
    <div className="w-full pb-5 bg-slider-3 bg-cover bg-center ">
      <Advertisement products={products??[]}></Advertisement>


      {/* Aside bar and products list */}
      <div className="flex flex-col lg:flex-row justify-center my-20 gap-10 items-center lg:items-start">
        {/* Aside menu */}
        <div className="md:w-1/3 border  bg-[#00A4EF] rounded-md opacity-80 text-white ">
            <ul className="menu w-full p-5 text-2xl font-bold">
              {
                categories?.map((brand)=><NavLink to={`/categories/${brand?.name}`} key={brand?._id}><li className="bg-cyan-500 mb-1 p-2 hover:bg-[#00A4EF]">{brand?.name}</li></NavLink>)
              }
             
            </ul>
        </div>
        {/* Products Carts */}
        <div className="grid grid-cols-1 md:grid-cols-2  gap-x-5 gap-y-5 ">
              {products?.map((items)=><ProductDisplayCard key={items?._id} products={items}></ProductDisplayCard>)}
        </div>
      </div>
    </div>
  );
};

export default CategoryDetails;
