const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const tenant = require("../middleware/tenant");
const role = require("../middleware/role");
const productController = require("../controller/product.controller");

// Apply auth & tenant middleware globally
router.use(auth, tenant);

// Routes
router.post("/", role("Owner", "Manager"), productController.createProduct);
router.get("/", productController.getProducts);
router.get("/:id", productController.getProductById);
router.put("/:id", role("Owner", "Manager"), productController.updateProduct);
router.delete("/:id", role("Owner"), productController.deleteProduct);

module.exports = router;