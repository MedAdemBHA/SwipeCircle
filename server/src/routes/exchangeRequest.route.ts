import { Router } from "express";
import { auth } from "../middleware/auth";
import {
  createExchangeRequest,
  getSentRequests,
  getReceivedRequests,
  acceptExchangeRequest,
  rejectExchangeRequest,
  cancelExchangeRequest,
} from "../controllers/exchangeRequest.controller";

const router = Router();

// All routes require authentication
router.use(auth);

/**
 * @swagger
 * /exchange-requests/create:
 *   post:
 *     summary: Create a new exchange request
 *     tags: [Exchange Requests]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - requestedProductId
 *               - offeredProductId
 *             properties:
 *               requestedProductId:
 *                 type: string
 *                 description: ID of the product being requested
 *               offeredProductId:
 *                 type: string
 *                 description: ID of the product being offered
 *               message:
 *                 type: string
 *                 description: Optional message to the owner
 *     responses:
 *       201:
 *         description: Exchange request created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ExchangeRequest'
 *       400:
 *         description: Invalid request
 *       401:
 *         description: Unauthorized
 */
router.post("/create", createExchangeRequest);

/**
 * @swagger
 * /exchange-requests/sent:
 *   get:
 *     summary: Get all exchange requests sent by current user
 *     tags: [Exchange Requests]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sent exchange requests retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ExchangeRequest'
 *       401:
 *         description: Unauthorized
 */
router.get("/sent", getSentRequests);

/**
 * @swagger
 * /exchange-requests/received:
 *   get:
 *     summary: Get all exchange requests received by current user
 *     tags: [Exchange Requests]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Received exchange requests retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ExchangeRequest'
 *       401:
 *         description: Unauthorized
 */
router.get("/received", getReceivedRequests);

/**
 * @swagger
 * /exchange-requests/{id}/accept:
 *   put:
 *     summary: Accept an exchange request
 *     tags: [Exchange Requests]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Exchange request ID
 *     responses:
 *       200:
 *         description: Exchange request accepted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ExchangeRequest'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Exchange request not found
 */
router.put("/:id/accept", acceptExchangeRequest);

/**
 * @swagger
 * /exchange-requests/{id}/reject:
 *   put:
 *     summary: Reject an exchange request
 *     tags: [Exchange Requests]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Exchange request ID
 *     responses:
 *       200:
 *         description: Exchange request rejected successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ExchangeRequest'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Exchange request not found
 */
router.put("/:id/reject", rejectExchangeRequest);

/**
 * @swagger
 * /exchange-requests/{id}/cancel:
 *   put:
 *     summary: Cancel an exchange request
 *     tags: [Exchange Requests]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Exchange request ID
 *     responses:
 *       200:
 *         description: Exchange request cancelled successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ExchangeRequest'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Exchange request not found
 */
router.put("/:id/cancel", cancelExchangeRequest);

export default router;
