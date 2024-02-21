import { NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();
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
      <li >
        <NavLink
          to="/allBrands"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "menu_active" : ""
          }
        >
          All Brands
        </NavLink>
      </li>
      <li >
        <NavLink
          to="/register"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "menu_active" : ""
          }
        >
          Register
        </NavLink>
      </li>
      <li >
        <NavLink
          to="/login"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "menu_active" : ""
          }
        >
          Login
        </NavLink>
      </li> 
      <li >
        <NavLink
          to="/addProducts"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "menu_active" : ""
          }
        >
          Add Product
        </NavLink>
      </li>
      <li >
        <NavLink
          to="/myCart"
          className={({ isActive, isPending }) =>
            isPending ? "pending" : isActive ? "menu_active" : ""
          }
        >
          My Cart
        </NavLink>
      </li>
    </>
  );
  return (
    <div className={`navbar  ${location.pathname==='/' && 'absolute z-10'}`}>
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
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
        <a className="btn btn-ghost text-xl">daisyUI</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className=" text-gray-700 font-semibold menu menu-horizontal px-1">{menu_items}</ul>
      </div>
      <div className="navbar-end">
        <a className="btn">Button</a>
      </div>
    </div>
  );
};

export default Navbar;
