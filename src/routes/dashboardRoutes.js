const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Branch-level dashboard metrics
 */

/**
 * @swagger
 * /api/dashboard/{branchId}:
 *   get:
 *     summary: Get dashboard KPIs for a branch
 *     tags: [Dashboard]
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
 *         description: Dashboard metrics
 */
router.get('/:branchId', dashboardController.getDashboardMetrics);

/**
 * @swagger
 * /api/dashboard/{branchId}/sales-trend:
 *   get:
 *     summary: Get sales trend for a branch (daily totals)
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: branchId
 *         required: true
 *         schema:
 *           type: integer
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Sales trend data
 */
router.get('/:branchId/sales-trend', dashboardController.getSalesTrend);

/**
 * @swagger
 * /api/dashboard/{branchId}/top-products:
 *   get:
 *     summary: Get top-selling products for a branch
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: branchId
 *         required: true
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 5
 *     responses:
 *       200:
 *         description: Top products data
 */
router.get('/:branchId/top-products', dashboardController.getTopProducts);

/**
 * @swagger
 * /api/dashboard/{branchId}/profitability-trend:
 *   get:
 *     summary: Get profitability trend for a branch
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: branchId
 *         required: true
 *         schema:
 *           type: integer
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Profitability trend data
 */
router.get('/:branchId/profitability-trend', dashboardController.getProfitabilityTrend);

module.exports = router;
