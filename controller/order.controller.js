const mongoose = require("mongoose");
const Order = require("../models/Order");
const ProductVariant = require("../models/ProductVariant");
const StockMovement = require("../models/StockMovement");

exports.createOrder = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const [order] = await Order.create(
      [
        {
          tenantId: req.tenantId,
          userId: req.user.id,
          status: "Confirmed",
          items: req.body.items,
        },
      ],
      { session }
    );

    for (const item of req.body.items) {
      // Reduce stock only if sufficient quantity exists
      const result = await ProductVariant.updateOne(
        {
          _id: item.variantId,
          tenantId: req.tenantId,
          stock: { $gte: item.qty },
        },
        { $inc: { stock: -item.qty } },
        { session }
      );

      if (result.modifiedCount === 0) {
        throw new Error("Insufficient stock for one or more items");
      }

      // Record stock movement
      await StockMovement.create(
        [
          {
            tenantId: req.tenantId,
            variantId: item.variantId,
            type: "sale",
            quantity: -item.qty,
            referenceId: order._id,
          },
        ],
        { session }
      );
    }

    await session.commitTransaction();
    res.status(201).json(order);
  } catch (error) {
    await session.abortTransaction();
    res.status(400).json({ error: error.message });
  } finally {
    session.endSession();
  }
};