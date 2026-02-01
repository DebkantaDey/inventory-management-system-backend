const Product = require("../models/Product");
const ProductVariant = require("../models/ProductVariant");


exports.createProduct = async (req, res, next) => {
  try {
    const { name, description, attributes, variants } = req.body;

    if (!name || !Array.isArray(variants) || variants.length === 0) {
      return res
        .status(400)
        .json({ message: "Product name and at least one variant are required" });
    }

    // Create product
    const product = await Product.create({
      tenantId: req.tenantId,
      name,
      description,
      attributes,
    });

    // Prepare variant documents
    const variantDocs = variants.map((variant) => ({
      tenantId: req.tenantId,
      productId: product._id,
      sku: variant.sku,
      attributes: variant.attributes,
      stock: variant.stock ?? 0,
      reorderPoint: variant.reorderPoint ?? 0,
      price: variant.price,
    }));

    await ProductVariant.insertMany(variantDocs);

    res.status(201).json({
      message: "Product created successfully",
      productId: product._id,
    });
  } catch (error) {
    next(error);
  }
};


exports.getProducts = async (req, res, next) => {
  try {
    const products = await Product.find({
      tenantId: req.tenantId,
    }).lean();

    if (!products.length) {
      return res.json([]);
    }

    const productIds = products.map((p) => p._id);

    const variants = await ProductVariant.find({
      tenantId: req.tenantId,
      productId: { $in: productIds },
    }).lean();

    // Attach variants to their products
    const productMap = {};
    products.forEach((product) => {
      productMap[product._id] = {
        ...product,
        variants: [],
      };
    });

    variants.forEach((variant) => {
      productMap[variant.productId]?.variants.push(variant);
    });

    res.status(200).json(Object.values(productMap));
  } catch (error) {
    next(error);
  }
};


exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      tenantId: req.tenantId,
    }).lean();

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const variants = await ProductVariant.find({
      tenantId: req.tenantId,
      productId: product._id,
    }).lean();

    res.status(200).json({
      ...product,
      variants,
    });
  } catch (error) {
    next(error);
  }
};


exports.updateProduct = async (req, res, next) => {
  try {
    const updatedProduct = await Product.findOneAndUpdate(
      {
        _id: req.params.id,
        tenantId: req.tenantId,
      },
      req.body,
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(updatedProduct);
  } catch (error) {
    next(error);
  }
};


exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findOneAndDelete({
      _id: req.params.id,
      tenantId: req.tenantId,
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await ProductVariant.deleteMany({
      tenantId: req.tenantId,
      productId: product._id,
    });

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    next(error);
  }
};