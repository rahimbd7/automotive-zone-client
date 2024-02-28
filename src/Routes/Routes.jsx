import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../MainLayout/MainLayout";
import HomePage from "../Pages/Home/HomePage";
import CategoryDetails from "../Components/CategoryDetails";
import AddProductPage from "../Pages/Products/AddProductPage";
import ProductDetailsPage from "../Pages/Products/ProductDetailsPage";
import ProductUpdatePage from "../Pages/Products/ProductUpdatePage";
import RegisterPage from "../Pages/Register/RegisterPage";
import LoginPage from "../Pages/Login/LoginPage";



const routers = createBrowserRouter([
    {
        path: "/",
        element:<MainLayout></MainLayout>,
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
                element:<AddProductPage></AddProductPage>
            },
            {
                path:'/products/details/:id',
                element:<ProductDetailsPage></ProductDetailsPage>,
                loader:({params})=>fetch(`http://localhost:3000/products/details/${params.id}`)
            },
            {
                path:'/products/update/:id',
                element:<ProductUpdatePage></ProductUpdatePage>,
                loader:({params})=>fetch(`http://localhost:3000/products/details/${params.id}`)
            }
        
        ]
    }
])
 
export default routers;