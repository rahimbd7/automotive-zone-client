import axios from "axios";
import Swal from "sweetalert2";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../AuthProvider/AuthProvider";
import AOS from "aos";
import "aos/dist/aos.css"; 



const AddProductPage = () => {
  const {loading} = useContext(AuthContext);
  console.log(loading);
  const [categories, setCategories] = useState(null);

  //   For fetching the category data dynamically
  const getCategories = async () => {
    try {
      const result = await axios.get("https://automotive-zone-backend.vercel.app/categories");
      const data = await result.data;
      setCategories(data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getCategories();
    AOS.init();
  }, []);

  // console.log(categories)

  const  addProduct = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("product_name");
    const price = form.get("product_price");
    const rating = form.get("product_rating");
    const image = form.get("product_image");
    const description = form.get("product_desc");
    const brand = form.get("brand");

    const products = {
      name,
      price,
      brand,
      rating,
      image,
      description
    };

    console.log(products);
    
    // Insert the data to database through api end point


    try {
        const result = await axios.post('https://automotive-zone-backend.vercel.app/products/add',products,{
            headers:{
                'Content-Type': 'application/json'
            }
        })
        const data = await result.data;

        if(data.acknowledged){
            Swal.fire({
                position: "middle",
                icon: "success",
                title: "Product has successfully added!",
                showConfirmButton: false,
                timer: 1500
              });
        }
        console.log(data);
        // console.log(e.target.value)
    } catch (error) {
        console.log(error);
    }


//   console.log(e.currentTarget);

  }

  return (
    <div className="w-full py-[10%] flex justify-center bg-slider-3 bg-cover  ">
      <div data-aos='flip-right' className=" md:w-2/3 lg:w-1/3 bg-[#00A4EF] rounded-lg  opacity-80 p-3 md:p-5 flex justify-center">
        <div className="text-white  py-5">
          <form onSubmit={addProduct} className="space-y-6 w-96">
          
            <div className="flex justify-between ">
              <label className="text-lg md:text-xl font-semibold" htmlFor=" product_name">Product Name</label>
              <input
                type="text"
                placeholder="Product Name"
                className="text-center w-full outline-none border-b-2 rounded-sm"
                name="product_name"
                required
              />
            </div>

            <div className="flex justify-between">
              <label className="text-lg md:text-xl font-semibold pr-2" htmlFor="product_price" >
                Product Price{" "}
              </label>
              <input
                type="text"
                placeholder=" $Product Price"
                className="text-center w-full outline-none border-b-2 rounded-sm"
                name="product_price"
                required
              />
            </div>

            <div className="flex">
              <label className="text-lg md:text-xl font-semibold pr-2" htmlFor="product_name" >
                Select  Brand
              </label>
              <select
                name="brand"
                id="brand"
                required
                className="w-full text-center outline-none border-b-2 rounded-sm"
              >
                <option value="">Brands</option>
                {/* Brands are fetched dynamically */}
                {categories?.map((item) => (
                  <option key={item?._id} value={item?.name}>
                    {item?.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-between">
              <label className="text-lg md:text-xl font-semibold" htmlFor=" product_name">Product Rating</label>
              <input
                type="number"
                min={1} max={5}
                placeholder="Product Rating out of 5"
                className="text-center w-full outline-none border-b-2 rounded-sm"
                name="product_rating"
                required
              />
            </div>

            <div className="flex justify-between">
              <label className="text-lg md:text-xl font-semibold"  htmlFor=" product_name">Product Image </label>
              <input
                type="text"
                placeholder="Ex: https://your_image.png/jpg/jpeg"
                className="text-center w-full outline-none border-b-2 rounded-sm"
                name="product_image"
                required
              />
            </div>

            <div className="flex  flex-col gap-3">
              <label htmlFor=" product_desc">Product Description </label>
              <textarea name="product_desc" id="" cols="35" rows="10"
              className=" w-full outline-none border-b-2 rounded-sm"
              required placeholder="PRODUCT DESCRIPTION IS HERE ..."></textarea>
            </div>

            <div className="pt-5">
              <button
                type="submit"
                className="btn w-full bg-[#00A4EF] text-white border-white border-2 text-lg font-semibold"              >
                Add Product
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProductPage;
