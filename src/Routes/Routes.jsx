import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../MainLayout/MainLayout";
import HomePage from "../Pages/Home/HomePage";
import CategoryDetails from "../Components/CategoryDetails";
import AddProductPage from "../Pages/Products/AddProductPage";
import ProductDetailsPage from "../Pages/Products/ProductDetailsPage";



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
            }
        
        ]
    }
])
 
export default routers;