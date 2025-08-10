import React, { useEffect, useState } from "react";
import Products from "../components/Products";
import api from "../axios";

const Jeans = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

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

  const jeansItems = products
    .filter((item) => item.productType === "jeans")
    .filter((item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <>
      <div className="jeans py-5">
        <div className="container">
          {/* ✅ Search Box */}
          <div className="search-container">
            <div className="search-input-wrapper">
              <i className="fas fa-search search-icon"></i>
              <input
                type="text"
                className="custom-search-input"
                placeholder="Search jeans by title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Section Heading */}
          <div className="row align-items-center g-2 pb-3">
            <div className="col-lg-5">
              <div className="jeans-border"></div>
            </div>
            <div className="col-lg-2">
              <h2 className="text-center mb-0">JEANS</h2>
            </div>
            <div className="col-lg-5">
              <div className="jeans-border"></div>
            </div>
          </div>

          {/* ✅ Products or Message */}
          {jeansItems.length > 0 ? (
            <Products jeansItems={jeansItems} deleteProduct={deleteProduct} />
          ) : (
            <p className="text-center mt-5">No jeans available</p>
          )}
        </div>
      </div>
    </>
  );
};

export default Jeans;
