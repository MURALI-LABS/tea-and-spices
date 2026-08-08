const db = require("../config/db");

const getStats = (req, res) => {
  db.serialize(() => {
    db.get("SELECT COUNT(*) AS products FROM products", (e1, p) => {
      if (e1) return res.status(500).json(e1);

      db.get("SELECT COUNT(*) AS orders FROM orders", (e2, o) => {
        if (e2) return res.status(500).json(e2);

        db.get("SELECT COUNT(*) AS customers FROM users", (e3, c) => {
          if (e3) return res.status(500).json(e3);

          db.get(
            "SELECT IFNULL(SUM(total),0) AS revenue FROM orders",
            (e4, r) => {
              if (e4) return res.status(500).json(e4);

              res.json({
                products: p.products,
                orders: o.orders,
                customers: c.customers,
                revenue: r.revenue,
              });
            }
          );
        });
      });
    });
  });
};

module.exports = { getStats };