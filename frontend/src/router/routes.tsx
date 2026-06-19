import { createBrowserRouter } from "react-router-dom"
import { Home } from "../pages/Home"
import { Calculator } from "../pages/Calculator"
import { Library } from "../pages/Library"
import Layout from "@/components/Layout"

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/resursointilaskuri", element: <Calculator /> },
      { path: "/resursointilaskuri/:id", element: <Calculator /> },
      { path: "/laskelmat", element: <Library />}
    ],
  },
])
