import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../MainLayout/MainLayout";


const routers = createBrowserRouter([
    {
        path: "/",
        element:<MainLayout></MainLayout>
    }
])
 
export default routers;