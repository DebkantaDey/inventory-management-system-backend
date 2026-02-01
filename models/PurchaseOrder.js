const mongoose = require("mongoose");

const purchaseOrderSchema = new mongoose.Schema(
  {
    tenantId: {
      type: mongoose.Schema.Types.ObjectId,
      index: true,
      required: true,
    },

    supplierId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "Draft",
        "Sent",
        "Confirmed",
        "PartiallyReceived",
        "Received",
      ],
      default: "Draft",
    },

    items: [
      {
        variantId: {
          type: mongoose.Schema.Types.ObjectId,
          required: true,
        },
        qtyOrdered: {
          type: Number,
          required: true,
        },
        qtyReceived: {
          type: Number,
          default: 0,
        },
        price: {
          type: Number,
          required: true,
        },
      },
    ],
  },
  { timestamps: true }
);

purchaseOrderSchema.index({ tenantId: 1, createdAt: -1 });

module.exports = mongoose.model("PurchaseOrder", purchaseOrderSchema);