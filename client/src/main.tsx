import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Signin from "./pages/Signin.tsx";
import Signup from "./pages/Signup.tsx";
import { QueryProvider } from "./lib/query-provider";
import { AuthProvider } from "./context";
import ProductDetails from "./pages/ProductDetails.tsx";
import ProductsPage from "./pages/ProductsPage.tsx";
import AdminPanel from "./pages/AdminPanel.tsx";
import AdminProducts from "./pages/AdminProducts.tsx";
import AdminProductForm from "./pages/AdminProductForm.tsx";
import AdminCategories from "./pages/AdminCategories.tsx";
import AdminCategoryForm from "./pages/AdminCategoryForm.tsx";
import AdminSubCategoryForm from "./pages/AdminSubCategoryForm.tsx";
import HomePage from "./pages/HomePage.tsx";
import { ProtectedRoute } from "./components/ProtectedRoute.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <HomePage />,
        index: true,
      },
      {
        path: "products",
        element: <ProductsPage />,
      },
      {
        path: "product/:id",
        element: <ProductDetails />,
      },
      {
        path: "admin",
        element: (
          <ProtectedRoute requireAdmin>
            <AdminPanel />
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/products",
        element: (
          <ProtectedRoute requireAdmin>
            <AdminProducts />
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/products/new",
        element: (
          <ProtectedRoute requireAdmin>
            <AdminProductForm />
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/products/edit/:id",
        element: (
          <ProtectedRoute requireAdmin>
            <AdminProductForm />
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/categories",
        element: (
          <ProtectedRoute requireAdmin>
            <AdminCategories />
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/categories/new",
        element: (
          <ProtectedRoute requireAdmin>
            <AdminCategoryForm />
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/categories/edit/:id",
        element: (
          <ProtectedRoute requireAdmin>
            <AdminCategoryForm />
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/sub-categories/new",
        element: (
          <ProtectedRoute requireAdmin>
            <AdminSubCategoryForm />
          </ProtectedRoute>
        ),
      },
      {
        path: "admin/sub-categories/edit/:id",
        element: (
          <ProtectedRoute requireAdmin>
            <AdminSubCategoryForm />
          </ProtectedRoute>
        ),
      },
    ],
  },


  {
    path: "login",
    element: <Signin />,
  },
  {
    path: "signup",
    element: <Signup />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </QueryProvider>
  </StrictMode>,
);
