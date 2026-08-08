const db = require("../config/db");

exports.getCustomers = (req, res) => {
  db.all(
    "SELECT id, name, email, role FROM users ORDER BY id DESC",
    [],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
};

exports.deleteCustomer = (req, res) => {
  db.run(
    "DELETE FROM users WHERE id=?",
    [req.params.id],
    function (err) {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Customer Deleted",
      });
    }
  );
};