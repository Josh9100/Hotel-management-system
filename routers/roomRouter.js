const express = require('express')

const { createRoom } = require('../controllers/roomController.js')
const { authMiddleware } = require('../middleware/authMiddleware.js')

const router = express.Router()

router.post('/room', authMiddleware, createRoom)

module.exports = router
