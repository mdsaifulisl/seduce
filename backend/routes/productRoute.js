const express = require("express");
const router = express.Router();
const upload = require("../utils/multer");
const productController = require("../controllers/productCrontroller");

router.post("/products", upload.single("image"), productController.addProduct);
router.get("/products", productController.getAllProducts);
router.get("/products/:id", productController.getProductById);
router.put("/products/:id", upload.single("image"), productController.updateProduct);
router.delete("/products/:id", productController.deleteProduct);

module.exports = router;
