const priceModel = require('../models/priceModel');

exports.getPrice = async (req, res) => {
  try {
    const prices = await priceModel.getPriceByProduct(req.params.productId);
    res.json(prices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createPrice = async (req, res) => {
  try {
    const price = await priceModel.createPrice(req.body);
    res.status(201).json(price);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updatePrice = async (req, res) => {
  try {
    const price = await priceModel.updatePrice(req.params.id, req.body);
    if (!price) return res.status(404).json({ message: 'Price not found' });
    res.json(price);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deletePrice = async (req, res) => {
  try {
    const result = await priceModel.deletePrice(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
