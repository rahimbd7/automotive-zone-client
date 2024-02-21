import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../MainLayout/MainLayout";
import HomePage from "../Pages/Home/HomePage";
import CategoryDetails from "../Components/CategoryDetails";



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
                element:<CategoryDetails></CategoryDetails>
            }
        
        ]
    }
])
 
export default routers;