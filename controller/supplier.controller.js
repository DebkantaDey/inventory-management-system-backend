const Supplier = require("../models/Supplier");


exports.createSupplier = async (req, res, next) => {
  try {
    const supplier = await Supplier.create({
      tenantId: req.tenantId,
      ...req.body,
    });

    res.status(201).json(supplier);
  } catch (error) {
    next(error);
  }
};