const mongoose = require("mongoose");

const productVariantSchema = new mongoose.Schema(
  {
    tenantId: {
      type: mongoose.Schema.Types.ObjectId,
      index: true,
      required: true,
    },

    productId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true,
    },

    sku: {
      type: String,
      required: true,
      trim: true,
    },

    attributes: {
      type: Object,
      default: {},
    },

    stock: {
      type: Number,
      default: 0,
    },

    reorderPoint: {
      type: Number,
      default: 0,
    },

    price: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);


productVariantSchema.index({ tenantId: 1, sku: 1 }, { unique: true });

module.exports = mongoose.model("ProductVariant", productVariantSchema);