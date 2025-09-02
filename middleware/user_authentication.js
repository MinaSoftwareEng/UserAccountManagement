function isAuthenticated(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
}
function requireRole(...alowedRoles) {
  return (req, res, next) => {
    const userRole = req.user?.role;
    if (!userRole || !alowedRoles.includes(userRole)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    return next();   
  };
}

module.exports = { isAuthenticated, requireRole };
