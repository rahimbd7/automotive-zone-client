import axios from "axios";
import Swal from "sweetalert2";
import { useEffect, useState } from "react";

const AddProductPage = () => {
  const [categories, setCategories] = useState(null);

  //   For fetching the category data dynamically
  const getCategories = async () => {
    try {
      const result = await axios.get("http://localhost:3000/categories");
      const data = await result.data;
      setCategories(data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getCategories();
  }, []);

  // console.log(categories)

  const  addProduct = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("product_name");
    const price = form.get("product_price");
    const rating = form.get("product_rating");
    const image = form.get("product_image");
    const brand = form.get("brand");

    const products = {
      name,
      price,
      brand,
      rating,
      image,
    };

    console.log(products);
    // Insert the data to database through api end point


    try {
        const result = await axios.post('http://localhost:3000/products/add',products,{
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
      <div className=" md:w-2/3 lg:w-1/3 bg-[#00A4EF] rounded-lg  opacity-80 p-5 flex justify-center">
        <div className="text-white">
          <form onSubmit={addProduct} className="space-y-6">
            <div className="flex justify-between">
              <label htmlFor=" product_name">Product Name</label>
              <input
                type="text"
                placeholder="Product Name"
                className="text-center w-full outline-none border-b-2 rounded-sm"
                name="product_name"
                required
              />
            </div>

            <div className="flex justify-between">
              <label htmlFor="product_name" className="pr-2">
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
              <label htmlFor="product_name" className="pr-5">
                Select the Brand
              </label>
              <select
                name="brand"
                id="brand"
                required
                className="w-80 text-center outline-none border-b-2 rounded-sm"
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
              <label htmlFor=" product_name">Product Rating</label>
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
              <label htmlFor=" product_name">Product Image </label>
              <input
                type="text"
                placeholder="Ex: https://your_image.png/jpg/jpeg"
                className="text-center w-full outline-none border-b-2 rounded-sm"
                name="product_image"
                required
              />
            </div>

            <div className="pt-5">
              <button
                type="submit"
                className="btn w-full bg-[#00A4EF] text-white"
              >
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
