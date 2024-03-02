import { useLoaderData, useNavigate } from "react-router-dom";
import ReactStarsRating from "react-awesome-stars-rating";
import { useContext } from "react";
import { AuthContext } from "../../AuthProvider/AuthProvider";
import axios from "axios";

const ProductDetailsPage = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const { uid } = user;

  // Receiving URL for go back to Category from product details view
  const { backURL, setBackURL } = useContext(AuthContext);

  setBackURL(backURL ?? "/");
  console.log(backURL);

  const data = useLoaderData();
  const { _id, name, price, brand, rating, image } = data || {};

  //Add Product to cart
  const addToCart = async () => {
    const cartItem = { uid, name, price, brand, rating, image };
    try {
      const result = await axios.post('http://localhost:3000/carts/add',cartItem,{
        headers:{
          'Content-Type':'application/json'
        }
      });
      const data = await result.data;
      console.log(data);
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
      <div className="w-5/6 md:w-2/3 bg-[#00A4EF] text-white opacity-90  rounded-md p-5 md:p-10 flex flex-col md:flex-col lg:flex-row gap-5 items-center">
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
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio
            tenetur repudiandae quod beatae dignissimos blanditiis quaerat
            laborum facilis! Officiis ad qui quam esse voluptate temporibus
            expedita adipisci at earum. Iure nam rerum facere provident placeat
            corporis labore, nihil quia tenetur veniam illo animi reprehenderit
            eum facilis magni sit sint culpa.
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
