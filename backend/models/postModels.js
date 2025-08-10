const db = require("../utils/db");


const Post = {
  getAll: (cb) => db.query("SELECT * FROM product", cb),


  getById: (id, cb) => db.query("SELECT * FROM product WHERE id = ?", [id], cb),


  create: (id, title, description, image, productType, price, cb) =>
    db.query(
      "INSERT INTO product (id, title, description, image, productType, price) VALUES (?, ?, ?, ?, ?, ?)",
      [id, title, description, image, productType, price],
      cb
    ),


  update: (id, title, description, image, productType, price, cb) =>
    db.query(
      "UPDATE product SET title = ?, description = ?, image = ?, productType = ?, price = ? WHERE id = ?",
      [title, description, image, productType, price, id],
      cb
    ),

    
  delete: (id, cb) => db.query("DELETE FROM product WHERE id = ?", [id], cb),
}

module.exports = Post;
