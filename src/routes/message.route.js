import express from 'express'
import { sendMessage, getMessages } from '../controllers/message.controller.js'
import { authMiddleware } from '../middleware/auth.middleware.js'

const messageRouter = express.Router()

messageRouter.post('/sent',authMiddleware,sendMessage)
messageRouter.get('/messages/:receiverId',authMiddleware,getMessages)

export default messageRouter