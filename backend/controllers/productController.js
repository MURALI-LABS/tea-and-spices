const db = require("../config/db");

// Get all products
exports.getProducts = (req, res) => {
  db.all("SELECT * FROM products", [], (err, rows) => {
    if (err) {
      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json(rows);
  });
};
// Get Single Product
exports.getProductById = (req, res) => {
  const { id } = req.params;

  db.get(
    "SELECT * FROM products WHERE id = ?",
    [id],
    (err, row) => {
      if (err) {
        return res.status(500).json({
          message: "Database Error",
        });
      }

      if (!row) {
        return res.status(404).json({
          message: "Product Not Found",
        });
      }

      res.json(row);
    }
  );
};
// Update Product
exports.updateProduct = (req, res) => {
  const { id } = req.params;

  const {
    name,
    category,
    price,
    image,
    description,
    stock,
  } = req.body;

  db.run(
    `UPDATE products
     SET name=?,
         category=?,
         price=?,
         image=?,
         description=?,
         stock=?
     WHERE id=?`,
    [
      name,
      category,
      price,
      image,
      description,
      stock,
      id,
    ],
    function (err) {
      if (err) {
        return res.status(500).json({
          message: "Update Failed",
        });
      }

      res.json({
        message: "Product Updated Successfully",
      });
    }
  );
};
// Delete Product
exports.deleteProduct = (req, res) => {
  const { id } = req.params;

  db.run(
    `DELETE FROM products WHERE id=?`,
    [id],
    function (err) {
      if (err) {
        return res.status(500).json({
          message: "Delete Failed",
        });
      }

      res.json({
        message: "Product Deleted Successfully",
      });
    }
  );
};

// Add product
exports.addProduct = (req, res) => {
  const {
    name,
    category,
    price,
    image,
    description,
    stock,
  } = req.body;

  db.run(
    `INSERT INTO products
    (name,category,price,image,description,stock)
    VALUES(?,?,?,?,?,?)`,
    [name, category, price, image, description, stock],
    function (err) {
      if (err) {
        return res.status(500).json({
          message: "Insert Failed",
        });
      }

      res.status(201).json({
        message: "Product Added",
        id: this.lastID,
      });
    }
  );
};