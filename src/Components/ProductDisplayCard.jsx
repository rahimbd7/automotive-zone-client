import ReactStarsRating from "react-awesome-stars-rating";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
const ProductDisplayCard = ({ products }) => {
  const { _id, name, image, brand, price, rating } = products;
  return (
    <div>
      <div data-aos='flip-left' className="card border border-[#00A4EF] card-compact w-96 md:w-[360px] lg:w-96 bg-base-100 shadow-xl rounded-md space-y-5">
        <figure>
          <img src={image} alt="Shoes" className="w-full h-[200px]" />
        </figure>
        <div className="card-body ">
          <div className="flex justify-between">
            <h2 className="card-title text-2xl text-[#00A4EF]">{name}</h2>
            <ReactStarsRating
              value={parseInt(rating)}
              className="flex "
              primaryColor="#00A4EF"
              isEdit={false}
            />
          </div>
          <div className="flex justify-between">
            <h2 className="badge badge-info rounded-md text-xl p-5 font-bold text-white">
              {brand}
            </h2>
            <h2 className="badge badge-info rounded-md text-xl p-5 font-bold text-white">
              $ {price}
            </h2>
          </div>

          <div className="card-actions flex justify-between items-center py-3">
            <Link to={`/products/update/${_id}`}>
              {" "}
              <button className="btn bg-[#00A4EF] text-white text-lg font-medium">
                Product Update
              </button>
            </Link>
            <Link to={`/products/details/${_id}`}>
              {" "}
              <button className="btn bg-[#00A4EF] text-white text-lg font-medium">
                Product Details
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

ProductDisplayCard.propTypes = {
  products: PropTypes.object.isRequired,
};
export default ProductDisplayCard;
