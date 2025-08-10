import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";


const Products = ({
  jeansItems,
  tshirtsItems,
  poloItems,
  panjabiItems,
  watchesItems,
  shoesItems,
  deleteProduct,
  }) => {
  const { addToCart } = useContext(CartContext);
  const { isLoggedIn } = useContext(AuthContext);
  const [selectedSizes, setSelectedSizes] = useState({});

  const handleSizeChange = (productId, size) => {
    setSelectedSizes((prev) => ({
      ...prev,
      [productId]: size,
    }));
  };
  const items = [
    ...(jeansItems || []),
    ...(tshirtsItems || []),
    ...(poloItems || []),
    ...(panjabiItems || []),
    ...(watchesItems || []),
    ...(shoesItems || []),
    
  ];

  return (
    <>
      <div className="row g-lg-4 g-2">
        {items.map((item, index) => (
          <div className="col-lg-4 col-md-6 col-6" key={`${item.id}-${index}`}>
            <div className="card h-100">
              <img
                src={item.image}
                className="card-img-top w-100 h-100 object-fit-cover"
                alt={item.title}
              />
              <div className="card-body">
                <Link to={`/product/${item.id}`}>
                  <h5 className="card-title">{item.title}</h5>
                </Link>
                <p className="card-text description">
                  {item.description.length > 50
                    ? item.description.slice(0, 50) + "..."
                    : item.description}
                </p>
                <h5 className="card-text mt-2">৳ {item.price}</h5>

                {[
                  "polo-shirt",
                  "tshirts",
                  "panjabi",
                  "shoes",
                  "jeans",
                ].includes(item.productType) && (
                  <div className="product-size pb-2">
                    {(item.productType === "jeans"
                      ? ["38", "40", "42", "44"]
                      : ["M", "L", "XL", "XXL"]
                    ).map((size) => (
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
                      const needsSize = [
                        "jeans",
                        "polo-shirt",
                        "tshirts",
                        "panjabi",
                        "shoes",
                      ];

                      if (
                        needsSize.includes(item.productType) &&
                        !selectedSizes[item.id]
                      ) {
                        alert("Please select a size");
                        return;
                      }

                      const productToAdd =
                        item.productType === "watches"
                          ? item
                          : {
                              ...item,
                              selectedSize: selectedSizes[item.id] || null,
                            };

                      addToCart(productToAdd);
                      setSelectedSizes((prev) => ({
                        ...prev,
                        [item.id]: "",
                      }));
                    }}
                  >
                    Add to Cart
                  </button> <br />
                  {isLoggedIn && <button className="delete" onClick={() =>   window.confirm("Are you sure you want to delete this product?") ? deleteProduct(item.id) : null}>Delete</button>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Products;
