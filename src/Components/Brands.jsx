
import { Link } from "react-router-dom";
import { PropTypes } from 'prop-types';
import { useEffect } from "react";

const Brands = ({ category }) => {
    const {_id,name,image} = category;

  return (
    <div className="flex items-center justify-center">
   <div data-aos= 'flip-left' className="dark:bg-slate-800 dark:text-white card card-compact w-80 md:w-96 bg-base-100 shadow-xl rounded-md">
  <figure><img src={image}  className="w-[150px] mt-5 h-[150px] rounded-lg"/></figure>
  <div className=" flex flex-col md:flex-row  justify-center items-center py-5 gap-5 md:gap-1 lg:gap-5">
  <div>
    <h4 className="text-xl lg:text-3xl text-[#00A4EF] font-semibold">{name}</h4>
  </div>
  <div><Link to={`/categories/${name}`}><button className="btn btn-primary">Show Details</button></Link></div>

  </div>
</div>
    </div>
  );
};

Brands.propTypes= {
    category: PropTypes.object.isRequired
}

export default Brands;
