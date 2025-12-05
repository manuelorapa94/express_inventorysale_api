const express = require('express');
const router = express.Router();
const priceController = require('../controllers/priceController');

/**
 * @swagger
 * tags:
 *   name: Prices
 *   description: Product pricing management
 */

/**
 * @swagger
 * /api/prices/{productId}:
 *   get:
 *     summary: Get product prices (branch-specific)
 *     tags: [Prices]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of prices for the product
 *       404:
 *         description: Product not found
 */

/**
 * @swagger
 * /api/prices:
 *   post:
 *     summary: Set a new price for a product in a branch
 *     tags: [Prices]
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
 *               - amount
 *             properties:
 *               productId:
 *                 type: integer
 *               branchId:
 *                 type: integer
 *               amount:
 *                 type: number
 *                 format: float
 *               currency:
 *                 type: string
 *                 example: PHP
 *     responses:
 *       201:
 *         description: Price created successfully
 */

/**
 * @swagger
 * /api/prices/{id}:
 *   put:
 *     summary: Update a price entry
 *     tags: [Prices]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               amount:
 *                 type: number
 *                 format: float
 *               currency:
 *                 type: string
 *     responses:
 *       200:
 *         description: Price updated successfully
 *       404:
 *         description: Price not found
 *   delete:
 *     summary: Delete a price entry
 *     tags: [Prices]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Price deleted successfully
 *       404:
 *         description: Price not found
 */

router.get('/:productId', priceController.getPrice);
router.post('/', priceController.createPrice);
router.put('/:id', priceController.updatePrice);
router.delete('/:id', priceController.deletePrice);

module.exports = router;
