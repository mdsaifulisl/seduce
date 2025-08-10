
const Post = require("../models/postModels");
const { v4: uuidv4 } = require("uuid");
const path = require("path");
const fs = require("fs");

exports.addProduct = (req, res) => {
  const id = uuidv4();
    const { title, description, price, productType } = req.body;
    const image = 'http://localhost:5000/uploads/' + req.file.filename;
    Post.create(id, title, description, image, productType, price, (err, result) => {
        if (err) {
            console.error(err);
            res.status(500).json({ message: "Failed to add product" });
        } else {
            res.status(201).json({ message: "Product added successfully", product: result });
        }
    });
};
  
exports.getAllProducts = (req, res) => {
    Post.getAll((err, products) => {
        if (err) {
            console.error(err);
            res.status(500).json({ error: "Failed to fetch products" });
        } else {
            res.status(200).json({ products });
        }
    });
};

exports.getProductById = (req, res) => {
  const id = req.params.id;
  Post.getById(id, (err, results) => {
    if (err || results.length === 0) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(results[0]); // এখানে [0] না দিলে পুরা array আসবে
  });
};


exports.updateProduct = (req, res) => {
    const id = req.params.id;
    const { title, description, price, productType } = req.body;
    const image = 'uploads/' + req.file.filename;
    Post.update(id, title, description, image, productType, price, (err, result) => {
        if (err) {
            console.error(err);
            res.status(500).json({ error: "Failed to update product" });
        } else {
            fs.unlinkSync(path.join(__dirname, '../uploads', result.image));
            res.status(200).json({ message: "Product updated successfully", product: result });
        }
    });
};

exports.deleteProduct = (req, res) => {
    const id = req.params.id;
  
    Post.getById(id, (err, results) => {
      if (err || results.length === 0) {
        return res.status(404).json({ error: "Product not found" });
      }
  
      const product = results[0];
  
      if (product.image) {
        const fileName = path.basename(product.image);
        const imagePath = path.join(__dirname, '..', 'uploads', fileName);
  
        fs.unlink(imagePath, (err) => {
          if (err) {
            console.error("Error deleting image file:", err);
          }
        });
      }
  
      Post.delete(id, (err, result) => {
        if (err) {
          console.error("Error deleting product:", err);
          return res.status(500).json({ error: "Failed to delete product" });
        }
  
        res.status(200).json({ message: "Product deleted successfully" });
      });
    });
  };