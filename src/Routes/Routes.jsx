import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import NewsCategories from "../Pages/NewsCategories";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../Pages/Login";
import Registration from "../Pages/Registration";
import NewsDetails from "../Pages/NewsDetails";
import PrivateRoutes from "./PrivateRoutes";
import Loading from "../Component/Loading";

export const routes = createBrowserRouter([
  {
    path: '/',
    Component: HomeLayout,
    children: [
      {
        index: true,
        path: '/',
        element:<Home></Home>
      },
      {
        path:'category/:id',
        element:<NewsCategories></NewsCategories>,
        loader: ()=> fetch('/news.json'),
        hydrateFallbackElement: <Loading></Loading>
      }
    ],
  },
  {
    path:'/auth',
    element:<AuthLayout></AuthLayout>,
    children:[
      {
        path:'/auth/login',
        element:<Login></Login>
      },
      {
        path:'/auth/registration',
        element:<Registration></Registration>
      }
    ]
  },
  {
    path:'/news-details/:id',
    element:<PrivateRoutes>
      <NewsDetails></NewsDetails>
      </PrivateRoutes> ,
    loader: ()=>fetch('/news.json'),
    hydrateFallbackElement: <Loading></Loading>
  }
]);