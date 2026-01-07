import "./App.css";
import { Route, Routes } from "react-router";
import Home from "./pages/Home/Home";
import Shop from "./pages/Shop/Shop";
import Login from "./pages/Login/Login";
import Bag from "./pages/Bag/Bag";
import Profile from "./pages/Profile/Profile";
import AdminPanel from "./pages/AdminPanel/AdminPanel";

import AdminOrders from "./components/AdminOrders/AdminOrders";
import Header from "./components/Header/Header";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import UpdateProduct from "./components/UpdateProduct/UpdateProduct";

import PrivateRoute from "./components/PrivateRoute";

import ThemeProvider from "./context/ThemeProvider";
function App() {
  return (
    <>
      <Header />
      <ThemeProvider>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/shop" element={<Shop />} />
          <Route path="/login" element={<Login />} />

          <Route path="/profile" element={<Profile />} />

          <Route path="/bag" element={<Bag />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route element={<PrivateRoute />}>
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/updated/:id" element={<UpdateProduct />} />
            <Route path="/orders/admin" element={<AdminOrders />} />
          </Route>
        </Routes>
      </ThemeProvider>
    </>
  );
}

export default App;
