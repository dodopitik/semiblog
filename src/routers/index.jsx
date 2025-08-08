import { createBrowserRouter } from "react-router-dom";
import Homepage from "../pages/Index";
import About from "../pages/about";
import RootLayout from "../Layout/RootLayout";
import Blogs from "../pages/blogs";
import Posts from "../pages/blogs/_id"
import { posts , postById } from "../apis/loader";
import ErrorPage from "../components/ErrorPage";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout/>,
        errorElement: <ErrorPage/>,
        children:[
            {
                path:'/',
                element:<Homepage/>
            },
            {
                path:'/about',
                element:<About/>
            }
            ,
            {
                path:'/blog/:id',
                element:<Posts/>,
                loader:postById
            }
            ,
            {
                path:'/blog',
                element:<Blogs/>,
                loader:posts

            }
        ]
    },
   
])