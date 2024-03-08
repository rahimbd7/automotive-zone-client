import { useLoaderData, useNavigate } from "react-router-dom";
import ReactStarsRating from "react-awesome-stars-rating";
import { useContext, useEffect } from "react";
import { AuthContext } from "../../AuthProvider/AuthProvider";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";
import Swal from "sweetalert2";

const ProductDetailsPage = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { uid } = user;

  useEffect(()=>{
    AOS.init();
  },[])

  // Receiving URL for go back to Category from product details view
  const { backURL, setBackURL } = useContext(AuthContext);

  setBackURL(backURL ?? "/");
  console.log(backURL);

  const data = useLoaderData();
  const { _id, name, price, brand, rating, image, description } = data || {};

  //Add Product to cart
  const addToCart = async () => {
    const cartItem = { uid, name, price, brand, rating, image };
    try {
      const result = await axios.post('https://automotive-zone-backend.vercel.app/carts/add',cartItem,{
        headers:{
          'Content-Type':'application/json'
        }
      });
      const data = await result.data;
      console.log(data);
      if(data.insertedId){
        Swal.fire({
          title: "Added to Cart",
          text: "Thanks for Purchase",
          icon: "success",
        });
      }
    } catch (error) {
      console.log(error);
    }
    console.log(cartItem);
  };

  const handleGoBackToCategory = () => {
    navigate(`${backURL}`);
  };

  return (
    <div className="w-full  flex  justify-center items-center py-20 bg-slider-2 bg-cover bg-center">
      <div data-aos='zoom-out' className="w-5/6 md:w-2/3 bg-[#00A4EF] text-white opacity-90  rounded-md p-5 md:p-10 flex flex-col md:flex-col lg:flex-row gap-5 items-center">
        <div className="lg:w-2/3">
          <img src={image} alt="" className="w-[400px] h-[400px] rounded-md" />
        </div>
        <div className="space-y-5 lg:w-2/3">
          <h2 className="text-3xl md:text-4xl font-bold">{name}</h2>
          <div className="flex gap-5 justify-between">
            <h4 className="text-xl md:text-3xl font-semibold">{brand}</h4>
            <h4 className="text-xl md:text-3xl font-semibold">${price}</h4>
          </div>
          <div className="flex gap-5 justify-between items-center">
            <h4 className="text-xl md:text-3xl font-semibold">Rating </h4>
            <h4 className="text-xl md:text-3xl font-semibold">
              <ReactStarsRating
                value={parseInt(rating)}
                className="flex "
                primaryColor="#fff"
                isEdit={false}
              />
            </h4>
          </div>
          <hr className="border" />
          <p className="text-base md:text-lg font-medium text-justify ">
            {description}
          </p>

          <div className="flex justify-between">
            <button
              onClick={() => addToCart(_id)}
              className="btn bg-cyan-500 border-white text-white font-semibold text-lg md:text-xl"
            >
              Add To Cart
            </button>

            <button
              onClick={handleGoBackToCategory}
              className="btn bg-cyan-500 border-white text-white font-semibold text-lg md:text-xl"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsPage;
