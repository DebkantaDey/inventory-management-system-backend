const mongoose = require("mongoose");

const stockMovementSchema = new mongoose.Schema(
  {
    tenantId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true,
    },

    variantId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true,
    },

    type: {
      type: String,
      enum: ["purchase", "sale", "return", "adjustment", "cancellation"],
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
    },

    referenceId: {
      type: mongoose.Schema.Types.ObjectId,
    },
  },
  { timestamps: true }
);


stockMovementSchema.index({ tenantId: 1, variantId: 1 });
stockMovementSchema.index({ tenantId: 1, createdAt: -1 });

module.exports = mongoose.model("StockMovement", stockMovementSchema);