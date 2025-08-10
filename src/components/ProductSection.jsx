// components/ProductSection.jsx
import React, { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import {Link} from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ProductSection = ({ title, items, link, deleteProduct }) => {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const { isLoggedIn } = useContext(AuthContext);
  const [selectedSizes, setSelectedSizes] = useState({});

  const handleSizeChange = (productId, size) => {
    setSelectedSizes((prev) => ({
      ...prev,
      [productId]: size,
    }));
  };

  const getSizesForType = (type) => {
    if (type === "jeans") return ["38", "40", "42", "44"];
    if (["polo-shirt", "tshirts", "panjabi", "shoes"].includes(type))
      return ["M", "L", "XL", "XXL"];
    return [];
  };

  return (
    <div className="jeans pb-5">
      <div className="container">
        <div className="row align-items-center g-2 pb-5">
          <div className="col-lg-5">
            <div className="jeans-border"></div>
          </div>
          <div className="col-lg-2">
            <h2 className="text-center mb-0">{title.toUpperCase()}</h2>
          </div>
          <div className="col-lg-5">
            <div className="jeans-border"></div>
          </div>
        </div>

        <div className="row g-lg-4 g-2">
          {items.map((item) => {
            const availableSizes = getSizesForType(item.productType);
            return (
              <div className="col-lg-4 col-md-6 col-6" key={item.id}>
                <div className="card h-100">
                  <img
                    src={item.image}
                    className="card-img-top h-100 w-100 object-fit-cover"
                    alt={item.title}
                  />
                  <div className="card-body">
                    <Link to={`/product/${item.id}`}>
                      <h5 className="card-title">{item.title}</h5>
                    </Link>
                    <p className="card-text description">{item.description.length > 50 ? item.description.slice(0, 50) + "..." : item.description}</p>
                    <h5 className="card-text mt-2">৳ {item.price}</h5>

                    {availableSizes.length > 0 && (
                      <div className="product-size pb-2">
                        {availableSizes.map((size) => (
                          <div className="size-box" key={`${item.id}-${size}`}>
                            <label htmlFor={`${item.id}-${size}`}>{size}</label>
                            <input
                              type="radio"
                              name={`size-${item.id}`}
                              id={`${item.id}-${size}`}
                              value={size}
                              checked={selectedSizes[item.id] === size}
                              onChange={(e) =>
                                handleSizeChange(item.id, e.target.value)
                              }
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="card-actions mt-2">
                      <button
                        className="button secondary"
                        onClick={() => {
                          const size = selectedSizes[item.id];
                          if (availableSizes.length > 0 && !size) {
                            alert("Please select a size");
                            return;
                          }
                          addToCart({ ...item, selectedSize: size || null });
                          setSelectedSizes((prev) => ({
                            ...prev,
                            [item.id]: "",
                          }));
                        }}
                      >
                        Add to Cart
                      </button> <br />
                      {
                        isLoggedIn && (
                          <button className="delete" onClick={() =>   window.confirm("Are you sure you want to delete this product?") ? deleteProduct(item.id) : null}>Delete</button>
                        )
                      } 
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-5">
          <button
            className="button secondary"
            onClick={() => navigate(link)}
          >
            View All <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductSection;
