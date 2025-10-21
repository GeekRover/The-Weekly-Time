import Root from "../Layout/Root";
import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import Auth from "../Pages/Auth";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
        {
            index:true,
            path:'/',
            Component: Home
        },
        {
            path:'auth',
            Component: Auth
        }
    ]
  }
]);

export default router;
