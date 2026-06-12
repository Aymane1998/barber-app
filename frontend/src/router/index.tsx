import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import ProtectedLayout from "../layouts/ProtectedLayout";
import PrivateRoute from "../components/PrivateRoute";
import Barbers from "../pages/Barbers";
import BarberProfile from "../pages/BarberProfile";
import Booking from "../pages/Booking";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },

  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    element: <PrivateRoute />,
    children: [
      {
        element: <ProtectedLayout />,
        children: [
          { path: "/dashboard", element: <Dashboard /> },
          { path: "/barbers", element: <Barbers /> },
          { path: "/barbers/:id", element: <BarberProfile /> },
          { path: "/booking", element: <Booking /> },
        ],
      },
    ],
  },
]);
