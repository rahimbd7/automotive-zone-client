import Marquee from "react-fast-marquee";
import PropTypes from "prop-types";
import demoImage from '../assets/demo.gif';
import logo from '../assets/logo.svg';
const Advertisement = ({ products }) => {
    console.log(products);
  return (
    <div className="flex flex-col lg:flex-row items-center justify-center bg-[#00A4EF] w-full p-10 gap-10 ">
      <div className="lg:w-1/3 space-y-5">
        <div>
          <h1 className="text-4xl font-bold text-white ">
            Discover Your Perfect Ride, Explore Our Latest Automotive Products
          </h1>
        </div>
        <p className="text-justify text-white font-medium ">
          Welcome to our product showcase, where your automotive dreams come to
          life. Browse through our curated collection of the latest vehicles,
          accessories, and gear designed to elevate your driving experience.
          From sleek sports cars to rugged trucks, and from high-performance
          parts to cutting-edge gadgets, we have got everything you need to take
          your ride to the next level. With detailed descriptions, stunning
          visuals, and expert recommendations, finding your perfect automotive
          companion has never been easier.
        </p>
      </div>
      <div className="w-full lg:w-2/3  flex items-center overflow-hidden">
        {
            products?.length!==0 ? <div>
            <Marquee>
              {products?.map((items) => (
                <div key={items?._id} className="relative">
                  <img
                    src={items?.image}
                    alt=""
                    className="w-[300px] h-[300px] p-5  mr-20"
                  />
                  <div className="absolute bottom-0 right-10  rounded-full bg-gray-100 text-black font-bold  p-5 text-center">
                    <img src={logo} alt="" className="mx-auto" />
                    Hot Deal
                    </div>
                </div>
              ))}
            </Marquee>
          </div> : <div className="md:mx-auto lg:ml-20"><img src={demoImage} alt="" /></div>
        }

        
      </div>
    </div>
  );
};

Advertisement.propTypes = {
  products: PropTypes.array.isRequired,
};

export default Advertisement;
