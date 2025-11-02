import "./App.css";
import Layout from "./Layout";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import MyBooks from "./pages/MyBooks";
import AddBook from "./pages/AddBook";
import EditBook from "./pages/EditBook";
import ExchangeRequests from "./pages/ExchangeRequests";
import BookDetails from "./pages/BookDetails";
import MatchMaking from "./pages/MatchMaking";
import ProductCatalog from "./pages/ProductCatalog";
import ProductDetails from "./pages/ProductDetails";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import MyCollection from "./pages/MyCollection";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";

const router = createBrowserRouter([
  {
    path: "/register",
    element: <Register/>,
  },
  {
    path: "/login",
    element: <Login/>,
  },
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/explore",
        element: <Explore />,
      },
      {
        path: "/products",
        element: <ProductCatalog />,
      },
      {
        path: "/product/:id",
        element: <ProductDetails />,
      },
      {
        path: "/add-product",
        element: <ProtectedRoute element={<AddProduct />} />,
      },
      {
        path: "/edit-product/:id",
        element: <ProtectedRoute element={<EditProduct />} />,
      },
      {
        path: "/my-collection",
        element: <ProtectedRoute element={<MyCollection />} />,
      },
      {
        path: "/my-books",
        element: <ProtectedRoute element={<MyBooks />} />,
      },
      {
        path: "/add-book",
        element: <ProtectedRoute element={<AddBook />} />,
      },
      {
        path: "/edit-book/:id",
        element: <ProtectedRoute element={<EditBook />} />,
      },
      {
        path: "/book/:id",
        element: <ProtectedRoute element={<BookDetails />} />,
      },
      {
        path: "/exchange-requests",
        element: <ProtectedRoute element={<ExchangeRequests />} />,
      },
      {
        path: "/match-making",
        element: <ProtectedRoute element={<MatchMaking />} />,
      },
      // Admin Routes
      {
        path: "/admin-dashboard",
        element: <ProtectedRoute element={<AdminDashboard />} />,
      },
      {
        path: "/admin-users",
        element: <ProtectedRoute element={<AdminUsers />} />,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
