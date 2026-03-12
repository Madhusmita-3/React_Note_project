import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/layout/Layout";

import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Help from "../pages/Help";
import Login from "../pages/Login";
import Register from "../pages/Register";
import UserDashboard from "../dashboard/Userdashboard";
import PrivateRouting from "../privaterouting/PrivateRouting";
import DashboardHome from "../dashboard/dashboardpages/DashboardHome";
import Profile from "../dashboard/dashboardpages/Profile";
import UpdateProfile from "../dashboard/dashboardpages/UpdateProfile";
import UpdateStatus from "../privaterouting/UpdateStatus";
import Addnotes from "../dashboard/dashboardpages/Addnotes";
import Allnotes from "../dashboard/dashboardpages/Allnotes";
import UpdateNote from "../dashboard/dashboardpages/UpdateNote";


export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "",
        element:<UpdateStatus>
          <Home />
        </UpdateStatus>
          
    
      },
      {
        path: "about",
        element: <About />
      },
      {
        path: "contact",
        element: <Contact />
      },
      {
        path: "help",
        element: <Help />
      },
      {
        path: "login",
        element: <Login />
      },
      {
        path: "register",
        element: <Register />
      },
      {
        path:'/dashboard',
        element:<PrivateRouting>
          <UserDashboard/>
        </PrivateRouting>,
        children:[
          {
            path:"/dashboard",
            element:<DashboardHome/>
          },
          {
            path:"/dashboard/profile/:userId",
            element:<Profile/>
          },
          {
            path:"/dashboard/updateprofile/:userId",
            element:<UpdateProfile/>
          },
          {
            path:"/dashboard/addnotes/:userId",
            element:<Addnotes/>
          },
          {
            path:"/dashboard/allnotes/:userId",
            element:<Allnotes/>
          },
          {
            path:"/dashboard/updatenotes/:noteId",
            element:<UpdateNote/>
          }
        ]
      }
    ]
  },
]);