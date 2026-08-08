const jwt = require("jsonwebtoken");

// Verifies the Bearer token issued by /api/auth/login and attaches the
// decoded user payload (id, email, role) to req.user.
// The payload matches exactly what authController.login signs.
const requireAuth = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

// Admin-only guard: requires a valid token whose user has role "admin".
const requireAdmin = (req, res, next) => {
  requireAuth(req, res, () => {
    if (req.user && req.user.role === "admin") {
      return next();
    }
    return res.status(403).json({ message: "Admin access required" });
  });
};

module.exports = { requireAuth, requireAdmin };
