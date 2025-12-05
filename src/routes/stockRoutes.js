const express = require('express');
const router = express.Router();
const stockController = require('../controllers/stockController');

/**
 * @swagger
 * tags:
 *   name: Stock
 *   description: Stock management
 */

/**
 * @swagger
 * /api/stock:
 *   get:
 *     summary: Get stock levels across all branches
 *     tags: [Stock]
 *     responses:
 *       200:
 *         description: List of stock levels
 */
router.get('/', stockController.getAllStock);

/**
 * @swagger
 * /api/stock/{branchId}:
 *   get:
 *     summary: Get stock levels for a specific branch
 *     tags: [Stock]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: branchId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Stock levels for branch
 *       404:
 *         description: Branch not found
 */
router.get('/:branchId', stockController.getStockByBranch);

/**
 * @swagger
 * /api/stock/adjust:
 *   post:
 *     summary: Adjust stock levels (add/remove quantities)
 *     tags: [Stock]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *               - branchId
 *               - quantity
 *             properties:
 *               productId:
 *                 type: integer
 *               branchId:
 *                 type: integer
 *               quantity:
 *                 type: integer
 *                 description: Positive to add, negative to remove
 *     responses:
 *       200:
 *         description: Stock adjusted successfully
 *       400:
 *         description: Invalid input
 */
router.post('/adjust', stockController.adjustStock);

/**
 * @swagger
 * /api/stock/transfer:
 *   post:
 *     summary: Transfer stock between branches
 *     tags: [Stock]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *               - fromBranchId
 *               - toBranchId
 *               - quantity
 *             properties:
 *               productId:
 *                 type: integer
 *               fromBranchId:
 *                 type: integer
 *               toBranchId:
 *                 type: integer
 *               quantity:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Stock transferred successfully
 *       400:
 *         description: Invalid input
 */
router.post('/transfer', stockController.transferStock);

module.exports = router;