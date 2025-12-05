const branchModel = require('../models/branchModel');

exports.getBranches = async (req, res) => {
  try {
    const branches = await branchModel.getAllBranches();
    res.json(branches);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBranchById = async (req, res) => {
  try {
    const branch = await branchModel.getBranchById(req.params.id);
    if (!branch) return res.status(404).json({ message: 'Branch not found' });
    res.json(branch);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createBranch = async (req, res) => {
  try {
    const branch = await branchModel.createBranch(req.body);
    res.status(201).json(branch);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateBranch = async (req, res) => {
  try {
    const branch = await branchModel.updateBranch(req.params.id, req.body);
    if (!branch) return res.status(404).json({ message: 'Branch not found' });
    res.json(branch);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteBranch = async (req, res) => {
  try {
    const result = await branchModel.deleteBranch(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
