const ProductVariant = require("../models/ProductVariant");
const Order = require("../models/Order");

exports.getDashboard = async (req, res, next) => {
  try {
    // Total inventory value = stock × price
    const inventoryResult = await ProductVariant.aggregate([
      { $match: { tenantId: req.tenantId } },
      {
        $group: {
          _id: null,
          value: { $sum: { $multiply: ["$stock", "$price"] } },
        },
      },
    ]);

    // Top 5 selling variants
    const topSellers = await Order.aggregate([
      { $match: { tenantId: req.tenantId } },
      { $unwind: "$items" },
      {
        $group: {
          _id: "$items.variantId",
          qty: { $sum: "$items.qty" },
        },
      },
      { $sort: { qty: -1 } },
      { $limit: 5 },
    ]);

    res.status(200).json({
      inventoryValue: inventoryResult[0]?.value || 0,
      topSellers,
    });
  } catch (error) {
    next(error);
  }
};