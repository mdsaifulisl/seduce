import React from "react";
import { Route, Routes, Link } from "react-router-dom";

// css
import 'bootstrap/dist/css/bootstrap.min.css';
import "./App.css";
import './assets/style/header.css';
import './assets/style/home.css';
import './assets/style/addproduct.css';
import './assets/style/productDetails.css';
import './assets/style/order.css';



// Component imports
import Header from "./components/header";
import Home from "./pages/Home";
import Jeans from "./pages/jeans";
import Polo from "./pages/polo";
import Tshirts from "./pages/Tshirts";
import Panjabi from "./pages/Panjabi";
import Watches from "./pages/Watches";
import Shoes from "./pages/Shoes";
import AddProduct from "./pages/AddProduct";
import Checkout from "./pages/chackOut";
import Login from "./pages/login";
import ProductDetails from "./pages/ProductDetails";
import OrderList from "./pages/OrderList";
import Footer from "./components/footer";
import PrivateRoute from "./components/PrivateRoute";

const App = () => {
  return (
    <>
      <Header />
      <div className="header_extra_padding"></div>
      <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/jeans" element={<Jeans/>} />
          <Route path="/polo" element={<Polo/>} />
          <Route path="/tshirts" element={<Tshirts/>} />
          <Route path="/panjabi" element={<Panjabi/>} />
          <Route path="/watches" element={<Watches/>} />
          <Route path="/shoes" element={<Shoes/>} />
          <Route path="/add-product" element={<PrivateRoute><AddProduct/></PrivateRoute>} />
          <Route path="/checkout" element={<Checkout/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/product/:id" element={<ProductDetails/>} />
          <Route path="/orders/alls" element={ <PrivateRoute><OrderList/></PrivateRoute>} />
        </Routes>
      </main>
      <Footer />
    </>
  ); 
};

export default App;
