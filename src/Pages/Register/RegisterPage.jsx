import { useContext, useEffect } from "react";
import { Form, Link, Navigate, useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import Swal from "sweetalert2";
import { AuthContext } from "../../AuthProvider/AuthProvider";

const RegisterPage = () => {
  const navigate = useNavigate();

  const { createUser, updateUserData } = useContext(AuthContext);

  useEffect(() => {
    AOS.init();
  }, []);

  const handleRegister = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const password = form.get("password");
    const photo = form.get("photo");

    // Input Validation
    if (password.length < 6) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Password is less then 6 Character",
      });
      return;
    } else if (!/[A-Z]/.test(password)) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Should have at least One UpperCase Character",
      });
      return;
    } else if (!/[#?!@$ %^&*-]/.test(password)) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Should have at least One Special character",
      });
      return;
    }

    // Creating users with Email and Password

    createUser(email, password)
      .then((res) => {
        updateUserData({ displayName: name, photoURL: photo })
          .then(() => {
            Swal.fire({
              title: "Welcome",
              text: "You have successfully registered!",
              icon: "success"
            });
            navigate('/');
          })
          .catch((err) => console.log(err));
        console.log("user created", res.user);
      })
      .then((err) => console.log(err));

    console.log(name, email, password, photo);
  };

  return (
    <div>
      {/* <ToastContainer /> */}
      <div className="bg-slider-2 h-screen py-0 bg-cover w-full flex items-center justify-center ">
        <div data-aos="flip-right" className="w-2/3 lg:w-1/3 mx-auto ">
          <form
            className="p-5 text-white  bg-[#00A4EF] rounded-xl opacity-80 "
            onSubmit={handleRegister}
          >
            <div className="form-control">
              <label className="label">
                <span className="label-text text-white font-semibold text-lg">
                  Name
                </span>
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="input input-bordered"
                required
                name="name"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text text-white font-semibold text-lg">
                  Email
                </span>
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="input input-bordered"
                required
                name="email"
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text text-white font-semibold text-lg">
                  Password
                </span>
              </label>
              <input
                type="password"
                placeholder="Provide your password"
                className="input input-bordered"
                required
                name="password"
              />{" "}
              <label className="label">
                <span className="label-text text-white font-semibold text-lg">
                  Photo URL
                </span>
              </label>
              <input
                type="text"
                placeholder="Provide your password"
                className="input input-bordered"
                required
                name="photo"
              />
              <label className="label">
                <p className=" text-white mt-2 ">
                  Already have an account .
                  <Link to="/login" className="hover:text-white">
                    <span className="hover:text-white font-semibold text-xl">
                      {" "}
                      Please Login
                    </span>
                  </Link>
                </p>
              </label>
            </div>

            <div className="form-control mt-3">
              <button
                type="submit"
                className="btn bg-primary_bg border-none text-white"
              >
                Register
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
