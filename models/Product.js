const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    tenantId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
    },

    attributes: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);


productSchema.index({ tenantId: 1, name: 1 });

module.exports = mongoose.model("Product", productSchema);