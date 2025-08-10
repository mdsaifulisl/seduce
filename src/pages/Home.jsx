import React, { useEffect, useState } from "react";
import Video from "../assets/videos/fassion.mp4";
import ProductSection from "../components/ProductSection";
import api from "../axios";

const Home = () => {
  const [products, setProducts] = useState([]);
  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");
      setProducts(response.data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };


  const jeansItems = products.filter((item) => item.productType === "jeans").slice(0, 6);
  const poloItems = products.filter((item) => item.productType === "polo-shirt").slice(0, 6);
  const tshirtItems = products.filter((item) => item.productType === "tshirts").slice(0, 6);
  const shoesItems = products.filter((item) => item.productType === "shoes").slice(0, 6);
  const watchesItems = products.filter((item) => item.productType === "watches").slice(0, 6);
  const panjabiItems = products.filter((item) => item.productType === "panjabi").slice(0, 6);

  return (
    <>
      {/* Hero Section */}
      <div className="video-background mb-5">
        <video autoPlay muted loop playsInline>
          <source src={Video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="video-overlay">
          <h1 className="text-white">Seduce the Senses</h1>
          <p className="text-white">Start your journey with Seduce.</p>
        </div>
      </div>
      {/* Hero Section End */}

      {
        jeansItems.length > 0 ? (
        <ProductSection title="Jeans" items={jeansItems} link="/jeans" deleteProduct={deleteProduct} />
      ) : null
      } 
      {
        poloItems.length > 0 ? (
        <ProductSection title="Polo Shirt" items={poloItems} link="/polo" deleteProduct={deleteProduct} />
      ) : null
      }
      {
        tshirtItems.length > 0 ? (
        <ProductSection title="T-Shirt" items={tshirtItems} link="/tshirts" deleteProduct={deleteProduct} />
      ) : null
      }
      {
        shoesItems.length > 0 ? (
        <ProductSection title="Shoes" items={shoesItems} link="/shoes" deleteProduct={deleteProduct} />
      ) : null
      }
      {
        watchesItems.length > 0 ? (
        <ProductSection title="Watches" items={watchesItems} link="/watches" deleteProduct={deleteProduct} />
      ) : null
      }
      {
        panjabiItems.length > 0 ? (
        <ProductSection title="Panjabi" items={panjabiItems} link="/panjabi" deleteProduct={deleteProduct} />
      ) : null
      }
    </>
  ); 
}; 

export default Home;
