const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');

/**
 * @swagger
 * tags:
 *   name: Reports
 *   description: Business reporting
 */

/**
 * @swagger
 * /api/reports/sales:
 *   get:
 *     summary: Generate sales report (branch/date range)
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: branchId
 *         schema:
 *           type: integer
 *         description: Branch ID to filter sales
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Start date for report
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: End date for report
 *     responses:
 *       200:
 *         description: Sales report data
 */

/**
 * @swagger
 * /api/reports/inventory:
 *   get:
 *     summary: Generate inventory report
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Inventory report data
 */

/**
 * @swagger
 * /api/reports/profitability:
 *   get:
 *     summary: Generate profitability comparison across branches
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profitability report data
 */

router.get('/sales', reportController.salesReport);
router.get('/inventory', reportController.inventoryReport);
router.get('/profitability', reportController.profitabilityReport);

module.exports = router;
