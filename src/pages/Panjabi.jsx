import React, { useEffect, useState } from "react";
import Products from "../components/Products";
import api from "../axios";

const Panjabi = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const panjabiItems = products
    .filter((item) => item.productType === "panjabi")
    .filter((item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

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
          <div className="row align-items-center g-2 pb-5">
            <div className="col-lg-5">
              <div className="jeans-border"></div>
            </div>
            <div className="col-lg-2">
              <h2 className="text-center mb-0">PANJABI</h2>
            </div>
            <div className="col-lg-5">
              <div className="jeans-border"></div>
            </div>
          </div>
          {panjabiItems.length > 0 ? (
            <Products panjabiItems={panjabiItems} deleteProduct={deleteProduct} />
          ) : (
            <p className="text-center mt-5">No panjabi available</p>
          )}
        </div>
      </div>
    </>
  );
};

export default Panjabi;
