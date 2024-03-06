import { Link, useLoaderData } from "react-router-dom";
import Cart from "../../Components/Cart";
import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const MyCartsPage = () => {
  const data = useLoaderData();
  const [cartsData, setCartsData] = useState(data);

  const handleCartsToBeDisplay = async (id) => {
    const url = `http://localhost:3000/carts/delete/${id}`;

    Swal.fire({
      title: "Are you sure?",
      text: "You want to Delete from Purchase",
      icon: "error",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const result = await axios.delete(url, {
            headers: {
              "Content-Type": "application/json",
            },
          });
          const data = result.data;
          if(data.deletedCount>0){
            Swal.fire({
              title: "Deleted!",
              text: "Product has been successfully deleted.",
              icon: "success",
            });
            const remainingCarts = cartsData?.filter((items) => items._id !== id);
            setCartsData(remainingCarts);
          }
        } catch (error) {console.log(error);}
        //
      }
    });







  

   
  };

  return (
    <div className=" w-full py-10">
      <h1 className="text-2xl md:text-3xl lg:text-5xl text-center font-medium md:font-semibold lg:font-bold pb-5">
        My Purchase
      </h1>

      {cartsData?.length !== 0 ? (
        <div className="flex justify-center items-center p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-5 lg:gap-x-20 lg:gap-y-10 ">
            {cartsData?.map((items) => (
              <Cart
                key={items._id}
                cartData={items}
                handleCartsToBeDisplay={handleCartsToBeDisplay}
              ></Cart>
            ))}
          </div>
        </div>
      ) : (
        <div className="w-full ">
          <h1 className="text-3xl md:text-5xl font-bold text-[#00A4EF] text-center mt-[6%] px-5">
            Sorry You Did not Purchase anything yet!
          </h1>
          <h2 className="text-2xl md:text-5xl font-bold text-[#00A4EF] text-center py-20 px-2">
            For Purchasing. <br /> Please visit the category section from{" "}
            <Link to="/">
              <span className="text-white">Home page</span>
            </Link>
          </h2>
        </div>
      )}

      {/* <div className="flex justify-center items-center p-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-5 lg:gap-x-20 lg:gap-y-10 ">
          {cartsData?.map((items) => (
            <Cart key={items._id} cartData={items} handleCartsToBeDisplay={handleCartsToBeDisplay}></Cart>
          ))}
        </div>
      </div> */}
    </div>
  );
};

export default MyCartsPage;
