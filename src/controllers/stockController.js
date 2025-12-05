const stockModel = require('../models/stockModel');

exports.getAllStock = async (req, res) => {
  try {
    const stock = await stockModel.getAllStock();
    res.json(stock);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStockByBranch = async (req, res) => {
  try {
    const { branchId } = req.params;
    const stock = await stockModel.getStockByBranch(branchId);
    res.json(stock);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.adjustStock = async (req, res) => {
  try {
    const { productId, branchId, quantity } = req.body;
    const updated = await stockModel.adjustStock(productId, branchId, quantity);
    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.transferStock = async (req, res) => {
  try {
    const { productId, fromBranchId, toBranchId, quantity } = req.body;
    const result = await stockModel.transferStock(productId, fromBranchId, toBranchId, quantity);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};