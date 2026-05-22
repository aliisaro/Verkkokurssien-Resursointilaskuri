import { createBrowserRouter } from "react-router-dom"
import { Home } from "../pages/Home"
import { Calculator } from "../pages/Calculator"
import Layout from "@/components/Layout"

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/laskuri", element: <Calculator /> },
    ],
  },
])
