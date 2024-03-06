import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useContext } from "react";
import { AuthContext } from "./../AuthProvider/AuthProvider";
import logo from '../assets/logo.svg'

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const handleLogout = () => {
    logout()
      .then(() => {
        navigate("/");
      })
      .catch((err) => console.log(err));
  };

  const menu_items = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "menu_active" : ""
          }
        >
          Home
        </NavLink>
      </li>{" "}
      <li>
        <NavLink
          to="/register"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "menu_active" : ""
          }
        >
          Register
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/login"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "menu_active" : ""
          }
        >
          Login
        </NavLink>
      </li>
      <li>
        {user && (
          <NavLink
            to="/addProducts"
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "menu_active" : ""
            }
          >
            Add Product
          </NavLink>
        )}
      </li>
      <li>
        {user && (
          <NavLink
            to={`/myCart/${user?.uid}`}
            className={({ isActive, isPending }) =>
              isPending ? "pending" : isActive ? "menu_active" : ""
            }
          >
            My Cart
          </NavLink>
        )}
      </li>
    </>
  );
  return (
    <div className={`navbar  ${location.pathname === "/" && "absolute z-10"}`}>
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="#00A4EF"
              viewBox="0 0 24 24"
              stroke="#00A4EF"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className=" menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            {menu_items}
          </ul>
        </div>
        <a className="hidden md:block  text-2xl font-bold text-[#00A4EF]">
          <img src={logo} alt="" className="inline-block mr-5" />
          Automotive Zone</a>
        <a className=" md:hidden  text-xl text-[#00A4EF]">
        <img src={logo} alt="" className="inline-block mr-5" />
          AZ</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className=" text-gray-700 font-semibold menu menu-horizontal px-1">
          {menu_items}
        </ul>
      </div>
      <div className="navbar-end">
      {user ? (
          <>
            <p className="text-[#00A4EF] text-md font-semibold uppercase pr-2">
              {user?.displayName}
            </p>
            <div className="avatar w-[40px] h-[30px] md:w-[50px] md:h-[50px]">
              <img src={user?.photoURL} alt="" className=" rounded-full" />
            </div>

            <a
              onClick={handleLogout}
              className="btn btn-sm bg-[#00A4EF] outline-none border-none ml-2 rounded-sm text-white"
            >
              Logout
            </a>
          </>
        ) : (
          <>
            <Link to="/login">
              <button className="btn  btn-sm bg-[#00A4EF] outline-none border-none text-white">
                Login
              </button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;
