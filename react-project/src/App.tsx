import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { UpdateUser } from "./pages/UpdateUser";
import { Layout } from "./components/Home/Layout";
import { CreateUser } from "./pages/CreateUser";
import { User } from "./pages/User";
import { Login } from "./pages/Login";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/Auth/ProtectedRoute";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <Layout />,
        children: [
          {
            path: "/",
            element: <User />,
          },
          {
            element: <ProtectedRoute allowedRoles={["ADMIN"]} />,
            children: [
              {
                path: "/user/create",
                element: <CreateUser />,
              },
              {
                path: "/user/update/:id",
                element: <UpdateUser />,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);

export const App = () => {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
};
