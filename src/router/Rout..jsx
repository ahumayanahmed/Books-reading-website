import { createBrowserRouter } from "react-router";
import Homepage from "../page/Homepage";
import Bookspage from "../page/Bookspage";
import Layout from "../Layout/Layout";
import ErrorPage from "../component/Errorpage";
import BookDetails from "../component/Bookdetails";
export const router = createBrowserRouter([
  {
    path: "/",
    element:<Layout/>,
    children:[
      {
        index:true,
        element:<Homepage/>
      },
      {
        path:"/books",
        element:<Bookspage/>
      },
      {
        path:"/bookdetails/:id",
        element: <BookDetails/>
      },
      
    ],
    errorElement:<ErrorPage/>
  },
  
]);