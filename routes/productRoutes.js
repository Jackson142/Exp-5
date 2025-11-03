const Product = require("../models/Product");

// CREATE
exports.createProduct = async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.send("Product Added");
};

// READ ALL
exports.getProducts = async (req, res) => {
  const data = await Product.find();
  res.json(data);
};

// READ ONE
exports.getProduct = async (req, res) => {
  const data = await Product.findById(req.params.id);
  res.json(data);
};

// UPDATE
exports.updateProduct = async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body);
  res.send("Product Updated");
};

// DELETE
exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.send("Product Deleted");
};
