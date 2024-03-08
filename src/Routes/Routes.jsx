import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../MainLayout/MainLayout";
import HomePage from "../Pages/Home/HomePage";
import CategoryDetails from "../Components/CategoryDetails";
import AddProductPage from "../Pages/Products/AddProductPage";
import ProductDetailsPage from "../Pages/Products/ProductDetailsPage";
import ProductUpdatePage from "../Pages/Products/ProductUpdatePage";
import RegisterPage from "../Pages/Register/RegisterPage";
import LoginPage from "../Pages/Login/LoginPage";
import PrivateRoute from "../PrivateRoute/PrivateRoute";
import MyCartsPage from "../Pages/MyCarts/MyCartsPage";
import ErrorPage from "../Pages/Errors/ErrorPage";



const routers = createBrowserRouter([
    {
        path: "/",
        element:<MainLayout></MainLayout>,
        errorElement:<ErrorPage></ErrorPage>,
        children:[
            {
                path:"/",
                element:<HomePage></HomePage>
            },
            {
                path:'/register',
                element:<RegisterPage></RegisterPage>
            },
            {
                path:'/login',
                element:<LoginPage></LoginPage>
            },
            {
                path:"/categories/:name",
                element:<CategoryDetails></CategoryDetails>,
            },
            {
                path:'/addProducts',
                element:(<PrivateRoute><AddProductPage></AddProductPage></PrivateRoute>)
            },
            {
                path:'/products/details/:id',
                element:<PrivateRoute><ProductDetailsPage></ProductDetailsPage></PrivateRoute>,
                loader:({params})=>fetch(`https://automotive-zone-backend.vercel.app/products/details/${params.id}`)
            },
            {
                path:'/products/update/:id',
                element:<PrivateRoute><ProductUpdatePage></ProductUpdatePage></PrivateRoute>,
                loader:({params})=>fetch(`https://automotive-zone-backend.vercel.app/products/details/${params.id}`)
            },
            {
                path:'/myCart/:uid',
                element:<PrivateRoute><MyCartsPage></MyCartsPage></PrivateRoute>,
                loader:({params})=>fetch(`https://automotive-zone-backend.vercel.app/carts/${params.uid}`)
            }
        
        ]
    }
])
 
export default routers;