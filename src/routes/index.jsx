import { createBrowserRouter } from "react-router-dom";

import Login from "@/features/auth/pages/Login";
import ProductsPage from "@/features/products/pages/ProductsPage";
import AdminDashboard from "@/features/admin/pages/AdminDashboard";

import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";

import Register from "@/features/auth/pages/Register";

import Base from "../shared/components/Base";

export const router = createBrowserRouter([
  {
    path: "/",
    element: 
      <ProtectedRoute>
        <Base />
      </ProtectedRoute>,
    children: [
      {
        index: true,
        element: (
          <ProtectedRoute>
            <ProductsPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/admin",
        element: (
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        ),
      },
      
    ],
  },
  {
    path: "/login",
      element: (
        <GuestRoute>
            <Login />
        </GuestRoute>
      ),
  },
  {
    path: "/register",
      element: <Register />,
  },
]);