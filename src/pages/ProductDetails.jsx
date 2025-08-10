/* eslint-disable react-hooks/exhaustive-deps */
import React, { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import api from "../axios";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  console.log(id)

  const fetchProduct = async () => {
    try {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error("Error fetching product:", error);
    }
  };

  useEffect(() => {
    fetchProduct();
    console.log("saproduct",product);
    setSelectedSize("");
  }, [id]);

  if (!product) return <p className="text-center mt-5">Loading...</p>;

  const handleAddToCart = () => {
    const needsSize = ["polo-shirt", "tshirts", "panjabi", "shoes", "jeans"];

    if (needsSize.includes(product.productType) && !selectedSize) {
      alert("Please select a size.");
      return;
    }

    const itemToAdd = {
      ...product,
      selectedSize: selectedSize || null,
    };

    addToCart(itemToAdd);
    setSelectedSize((prev) => ({
      ...prev,
      [product.id]: "",
    }));
  };

  const sizeOptions =
    product.productType === "jeans"
      ? ["38", "40", "42", "44"]
      : ["M", "L", "XL", "XXL"];

  return (
    <div className="product-details container py-5">
      <div className="row g-3">
        {/* Image */}
        <div className="col-md-6">
          <img src={product.image} alt={product.title} className="img-fluid"/>
        </div>
 
        {/* Info */}
        <div className="col-md-6">
          <h2>{product.title}</h2>
          <p className="secondary">৳ {product.price}</p>
          <p className="description">{product.description}</p>

          {/* Size Selector */}
          {["polo-shirt", "tshirts", "panjabi", "shoes", "jeans"].includes(
            product.productType
          ) && (
            <div className="mb-3">
              <strong>Select Size:</strong>
              <div className="d-flex gap-3 mt-2">
                {sizeOptions.map((size) => (
                  <label key={size} className="size-label">
                    <input
                      type="radio"
                      name="size"
                      value={size}
                      checked={selectedSize === size}
                      onChange={(e) => setSelectedSize(e.target.value)}
                    />
                    {size}
                  </label>
                ))}
              </div>
            </div>
          )}

          <button className="primary button mt-3" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
