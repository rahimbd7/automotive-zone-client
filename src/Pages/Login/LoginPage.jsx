

import { Link, useLocation, useNavigate,  } from "react-router-dom";

import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import AOS from "aos";
import "aos/dist/aos.css";
import { useContext, useEffect } from "react";
import { AuthContext } from "../../AuthProvider/AuthProvider";

const LoginPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {login, googleLogin, githubLogin} = useContext(AuthContext);

  useEffect(() => {
    AOS.init()
  },[])

  const handleLogin = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = form.get("email");
    const password = form.get("password");

    // Login User with Email and Password
    login(email,password)
    .then(res=>{
      console.log('logged succesfully ',res.user);
      setTimeout(() => {
        navigate(location?.state ? location.state : "/");
      }, 1000);
    })
    .catch(err=>console.log(err));
  }

  const handleGoogleLogin = () => {
    googleLogin()
    .then(res=>{console.log('loggedin ',res.user);
    setTimeout(() => {
      navigate(location?.state ? location.state : "/");
    }, 1000);})
    .catch(err=>console.log(err))
  };

  const handleGithubLogin = () => {
    githubLogin()
    .then((res)=>{
      console.log('github logged in ',res.user);
      setTimeout(() => {
      navigate(location?.state ? location.state : "/");
    }, 1000);})
    .then(err=>console.log(err))
  };
  
  return (
    <div>
      <div className="bg-slider-4 h-screen bg-cover w-full relative flex justify-center items-center">
        
          <div data-aos="flip-left" className="w-2/3 lg:w-1/3 mx-auto mt-5">
            <form
              className="p-10 bg-[#00A4EF] opacity-80 rounded-xl "
              onSubmit={handleLogin}
            >
              <div className="form-control">
                <label className="label">
                  <span className="label-text text-white font-semibold text-lg">
                    Email
                  </span>
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="input text-white border-white border-x-0 border-y-0 border-b-2  rounded-none focus:outline-none focus:border-b-2 focus:border-white"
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
                  className="input text-white  border-white border-x-0 border-y-0 border-b-2  rounded-none focus:outline-none focus:border-b-2 focus:border-white"
                  required
                  name="password"
                />
                <label className="label">
                  <p className=" text-white  ">
                    Don't have account?
                    <Link to="/register" className="hover:text-white">
                      <span className="hover:text-white"> Please Register</span>
                    </Link>
                  </p>
                </label>
              </div>
              <div className="form-control mt-6">
                <button
                  type="submit"
                  className="btn bg-primary_bg border-none text-white"
                >
                  Login
                </button>
              </div>

              {/* Social Login */}
              <div className="flex flex-col md:flex-row justify-between gap-4 text-white mt-5 ">
                <div
                  onClick={handleGoogleLogin}
                  className="cursor-pointer w-full bg-white text-black py-2 px-1 flex items-center rounded-md "
                >
                  <FcGoogle className="text-2xl mr-1 " />
                  Sign in with Google
                </div>
                <div
                  onClick={handleGithubLogin}
                  className="cursor-pointer bg-black w-full  text-white py-2 px-1 flex items-center rounded-md"
                >
                  <FaGithub className="inline text-2xl mr-1" />
                  Sign in with Github
                </div>
              </div>
            </form>
          </div>
      </div>
    </div>
  );
};

export default LoginPage;
