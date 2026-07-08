const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "portfolio-admin-token";

const requireAdminAuth = (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7)
    : "";

  if (!token || token !== ADMIN_TOKEN) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  next();
};

module.exports = { requireAdminAuth, ADMIN_TOKEN };
