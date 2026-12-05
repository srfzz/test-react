import { createBrowserRouter } from "react-router";
import AppLayout from "./layouts/AppLayout";
import HomePage from "./pages/HomePage";
import { taskRoutes } from "@/features/tasks";

export const router =createBrowserRouter([
    {
        path: "/",
        element:<AppLayout/>,
        children:[{index:true,element:<HomePage/>}, ...taskRoutes]
    }
])