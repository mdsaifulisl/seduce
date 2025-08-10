import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../axios";

const AddProduct = () => {
  const navigate = useNavigate();
  const fileInput = useRef(null);
  const [product, setProduct] = useState({
    title: "",
    description: "",
    price: "",
    productType: "",
    image: "",
  });
  
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
        setProduct((prev) => ({
        ...prev,
        image: files[0], 
      }));
    } else {
      setProduct((prev) => ({
        ...prev,
        [name]: name === "price" ? Number(value) : value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { title, description, price, productType, image } = product;

    if (!title || !description || !price || !productType || !image) {
      alert("Please fill out all fields.");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("productType", productType);
    formData.append("image", image); 

    try {
      const response = await api.post("/products", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert(response.data.message);
      setProduct({
        title: "",
        description: "",
        price: "",
        productType: "",
        image: null,
      });
      navigate("/add-product");
      fileInput.current.value = "";
      } catch (error) {
      console.error("Error adding product:", error);
      alert(error.response.data.message);
    }
  };

  return (
    <div className="add-product-panel p-4 border rounded shadow mt-5">
      <h3>Add New Product</h3>
      <form onSubmit={handleSubmit} className="d-flex flex-column gap-3 mt-3">
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={product.title}
          onChange={handleChange}
          className="form-control"
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          className="form-control"
          required
        />
        <select
          name="productType"
          value={product.productType}
          onChange={handleChange}
          className="form-control"
          required
        >
          <option value="">Select Product Type</option>
          <option value="jeans">Jeans</option>
          <option value="tshirts">T-Shirt</option>
          <option value="polo-shirt">Polo Shirt</option>
          <option value="shoes">Shoes</option>
          <option value="watches">Watches</option>
          <option value="panjabi">Panjabi</option>
        </select>
        <input
          type="file"
          name="image"
          ref={fileInput}
          onChange={handleChange}
          className="form-control"
          accept="image/*"
        />
        <textarea
          name="description"
          placeholder="Description"
          value={product.description}
          onChange={handleChange}
          className="form-control"
        />
        <button type="submit" className="btn btn-primary">
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
