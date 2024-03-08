import {  NavLink,  useLocation,  useParams } from "react-router-dom";
import Advertisement from "./Advertisement";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import './CategoryDetails.css';
import ProductDisplayCard from "./ProductDisplayCard";
import { AuthContext } from "../AuthProvider/AuthProvider";
import { GiSteeringWheel } from "react-icons/gi";
import AOS from "aos";
import "aos/dist/aos.css";

const CategoryDetails = () => {
  
  const { name } = useParams();
  const categoryLocation = useLocation();
  
  // Setting up current URL of Rendered Category wise Items in AuthContext
  const {setBackURL} = useContext(AuthContext);
  setBackURL(categoryLocation.pathname ?? '/');

  

  const [products, setProducts] = useState(null);
  const [categories,setCategories] = useState(null)

  const getCategoryProducts = async () => {
    try {
      const result = await axios.get(
        `https://automotive-zone-backend.vercel.app/categories/${name}`
      );
      const products = await result.data;


      // Fetching categories data
      const allCategories = await axios.get(`https://automotive-zone-backend.vercel.app/categories/`);
      const categories = await allCategories.data;
 
      setProducts(products);
      setCategories(categories);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(()=>{
    getCategoryProducts();
    AOS.init();
  },[name]);


  return (
    <div className="w-full pb-5 bg-slider-3 bg-cover bg-center ">
      <Advertisement products={products??[]}></Advertisement>


      {/* Aside bar and products list */}
      <div className="flex flex-col lg:flex-row justify-center my-20 gap-10 items-center lg:items-start">
        {/* Aside menu */}
        <div data-aos='fade-left' className="md:w-1/3 border  bg-[#00A4EF] rounded-md opacity-80 text-white ">
            <ul className="menu w-full p-5 text-2xl font-bold">
              {
                categories?.map((brand)=><NavLink to={`/categories/${brand?.name}`} key={brand?._id}><li className="bg-cyan-500 mb-1 p-2 hover:bg-[#00A4EF]">{brand?.name}</li></NavLink>)
              }
             
            </ul>
        </div>
        {/* Products Carts */}



        {
          console.log(products)
        }
        <div data-aos='fade-right' className={`grid grid-cols-1   gap-x-5 gap-y-5 ${products?.length==0 ? 'md:grid-cols-1 ': 'md:grid-cols-2'} `}>
          {
           
            products?.length!=0 ? (products?.map((items)=><ProductDisplayCard key={items?._id} products={items}></ProductDisplayCard>)) : (<div className="  flex flex-col justify-center items-center p-5 md:p-10 " >
              <p><GiSteeringWheel  className="text-9xl   text-[#00A4EF]"/></p>
              <h1 className="pt-5 text-4xl font-bold text-[#00A4EF]"><span>Sorry! The BRAND</span> <br /> is not available now</h1>
            </div>)

          }
          
        </div>
      </div>
    </div>
  );
};

export default CategoryDetails;
