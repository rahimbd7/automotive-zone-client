import axios from "axios";
import Swal from "sweetalert2";
import { useContext, useEffect, useState } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import { AuthContext } from "../../AuthProvider/AuthProvider";

const ProductUpdatePage = () => {
  const navigate = useNavigate();


  // Receiving URL for go back to Category from product details view
  const { backURL, setBackURL} = useContext(AuthContext);
  setBackURL(backURL ?? '/');
  console.log(backURL);


  // Loading the data of specific product for update
  const data = useLoaderData();
  const { _id, brand, image, name, price, rating, description } = data || {};
  // Setup specific product data to state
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
  }, []);

  const brandOptions = categories?.filter((items) => items?.name !== brand);
 

  // console.log(categories)

  const updateProduct = (e) => {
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
      description,
    };

    console.log(products);

    // update the data to database through api end point

    Swal.fire({
      title: "Are you sure?",
      text: "You want to update",
      icon: "success",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Update it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const result = await axios.put(
            `https://automotive-zone-backend.vercel.app/products/update/${_id}`,
            products,
            {
              headers: {
                "content-type": "application/json",
              },
            }
          );
          const data = result.data;
          if (data.modifiedCount > 0) {
            Swal.fire({
              title: "Updated!",
              text: "Product info has been Updated.",
              icon: "success",
            });
            setTimeout(()=>navigate(`${backURL}`),2000);
          }else{
            Swal.fire({
              title: "Updated!",
              text: "Product info has updated without any change.",
              icon: "success",
            });
            setTimeout(()=>navigate(`${backURL}`),1000);
          }
        } catch (err) {
          console.log(err);
        }

        
        //
      }
    });
  };

  return (
    <div className="w-full py-[10%] flex justify-center bg-slider-4 bg-cover  ">
      <div className=" md:w-2/3 lg:w-1/3 bg-[#00A4EF] rounded-lg  opacity-80 p-3 md:p-5 flex justify-center">
        <div className="text-white  py-5">
          <form onSubmit={updateProduct} className="space-y-6 w-96">
            <div className="flex justify-between ">
              <label
                className="text-lg md:text-xl font-semibold"
                htmlFor=" product_name"
              >
                Product Name
              </label>
              <input
                type="text" 
                placeholder="Product Name"
                defaultValue={name}
                className="text-black text-center w-full outline-none border-b-2 rounded-sm"
                name="product_name"
                required
              />
            </div>

            <div className="flex justify-between">
              <label
                className="text-lg md:text-xl font-semibold pr-2"
                htmlFor="product_price"
              >
                Product Price{" "}
              </label>
              <input
                type="number"
                placeholder=" $Product Price"
                defaultValue={price}
                className="text-black text-center w-full outline-none border-b-2 rounded-sm"
                name="product_price"
                required
              />
            </div>

            <div className="flex">
              <label
                className="text-lg md:text-xl font-semibold pr-2"
                htmlFor="product_name"
              >
                Select Brand
              </label>
              <select
                name="brand"
                id="brand"
                required
                className="text-black w-full text-center outline-none border-b-2 rounded-sm"
              >
                {/* Brands are fetched dynamically */}

                <option  defaultValue={brand}>{brand}</option>
                {brandOptions?.map((item) => (
                  <option key={item?._id} value={item?.name}>
                    {item?.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-between">
              <label
                className="text-lg md:text-xl font-semibold"
                htmlFor=" product_name"
              >
                Product Rating
              </label>
              <input
                type="number"
                defaultValue={rating}
                min={1}
                max={5}
                placeholder="Product Rating out of 5"
                className="text-black text-center w-full outline-none border-b-2 rounded-sm"
                name="product_rating"
                required
              />
            </div>

            <div className="flex justify-between">
              <label
                className="text-lg md:text-xl font-semibold"
                htmlFor=" product_name"
              >
                Product Image{" "}
              </label>
              <input
                type="text"
                defaultValue={image}
                placeholder="Ex: https://your_image.png/jpg/jpeg"
                className="text-black text-center w-full outline-none border-b-2 rounded-sm"
                name="product_image"
                required
              />
            </div>

            <div className="flex  flex-col gap-3">
              <label htmlFor=" product_desc">Product Description </label>
              <textarea
                name="product_desc"
                id=""
                cols="35"
                rows="10"
                defaultValue={description}
                className="text-black w-full outline-none border-b-2 rounded-sm"
                required
                placeholder="PRODUCT DESCRIPTION IS HERE ..."
              ></textarea>
            </div>

            <div className="pt-5">
              <button
                type="submit"
                className="btn w-full bg-[#00A4EF] text-white border-white border-2 text-lg font-semibold"
              >
                Update Product
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductUpdatePage;
