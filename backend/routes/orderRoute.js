import express from 'express';
import adminAuth from '../middleware/adminAuth.js'
import { placeOrder, placeOrderEasyPaisa, placeOrderJazzCash, allOrders, userOrders, updateStatus } from '../controllers/orderController.js';
import authUser from '../middleware/auth.js'

const orderRouter = express.Router()

// Admin Features
orderRouter.post('/list',adminAuth,allOrders)
orderRouter.post('/status',adminAuth,updateStatus)

// Payment Features
orderRouter.post('/place',authUser,placeOrder)
orderRouter.post('/easypaisa',authUser,placeOrderEasyPaisa)
orderRouter.post('/jazzcash',authUser,placeOrderJazzCash)

// User Feature
orderRouter.post('/userorders',authUser,userOrders)

export default orderRouter