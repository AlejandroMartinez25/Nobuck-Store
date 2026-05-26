import { Router } from 'express'
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  getOrderStats,
} from '../controllers/orderController.js'

const router = Router()

// Stats (must come before /:id)
router.get('/stats', getOrderStats)

// CRUD
router.post('/', createOrder)
router.get('/', getOrders)
router.get('/:id', getOrderById)
router.patch('/:id/status', updateOrderStatus)

export default router
