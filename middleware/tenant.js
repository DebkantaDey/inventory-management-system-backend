
module.exports = (req, res, next) => {
  if (!req.user?.tenantId) {
    return res.status(400).json({ message: "Tenant context missing" });
  }

  req.tenantId = req.user.tenantId;
  next();
};