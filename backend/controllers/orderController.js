const db = require("../config/db");

// Get all orders
exports.getOrders = (req, res) => {
  db.all("SELECT * FROM orders ORDER BY created_at DESC", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

// Get single order
exports.getOrderById = (req, res) => {
  db.get(
    "SELECT * FROM orders WHERE id = ?",
    [req.params.id],
    (err, row) => {
      if (err) return res.status(500).json(err);
      res.json(row);
    }
  );
};

// Add order
exports.addOrder = (req, res) => {
  const { user_id, total, status } = req.body;

  db.run(
    "INSERT INTO orders(user_id,total,status) VALUES(?,?,?)",
    [user_id, total, status || "Pending"],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Order Created",
        id: this.lastID,
      });
    }
  );
};

// Update order status
exports.updateOrder = (req, res) => {
  const { status } = req.body;

  db.run(
    "UPDATE orders SET status=? WHERE id=?",
    [status, req.params.id],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Order Updated",
      });
    }
  );
};

// Delete order
exports.deleteOrder = (req, res) => {
  db.run(
    "DELETE FROM orders WHERE id=?",
    [req.params.id],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Order Deleted",
      });
    }
  );
};