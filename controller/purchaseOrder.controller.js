const mongoose = require("mongoose");
const PurchaseOrder = require("../models/PurchaseOrder");
const ProductVariant = require("../models/ProductVariant");
const StockMovement = require("../models/StockMovement");


exports.receiveItems = async (req, res) => {
  const { poId, items } = req.body;
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const po = await PurchaseOrder.findOne({
      _id: poId,
      tenantId: req.tenantId,
    }).session(session);

    if (!po) {
      throw new Error("Purchase order not found");
    }

    for (const item of items) {
      const poItem = po.items.find(
        (i) => i.variantId.toString() === item.variantId
      );

      if (!poItem) continue;

      poItem.qtyReceived += item.qty;

      // Increase stock
      await ProductVariant.updateOne(
        { _id: item.variantId, tenantId: req.tenantId },
        { $inc: { stock: item.qty } },
        { session }
      );

      // Record stock movement
      await StockMovement.create(
        [
          {
            tenantId: req.tenantId,
            variantId: item.variantId,
            type: "purchase",
            quantity: item.qty,
            referenceId: po._id,
          },
        ],
        { session }
      );
    }

    // Update purchase order status
    po.status = po.items.every(
      (i) => i.qtyReceived >= i.qtyOrdered
    )
      ? "Received"
      : "PartiallyReceived";

    await po.save({ session });
    await session.commitTransaction();

    res.status(200).json(po);
  } catch (error) {
    await session.abortTransaction();
    res.status(400).json({ error: error.message });
  } finally {
    session.endSession();
  }
};