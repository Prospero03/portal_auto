const Router = require('express')
const userController = require('../controllers/userController')
const { verifyToken } = require('../middlewares/authMidlleware')
const orderController = require('../controllers/orderController')
const router = Router()

router.post('/register', userController.register)
router.post('/login', userController.login)
router.get('/cookie', userController.cookie)
router.get('/profile', verifyToken,  userController.profile)

router.post('/order/store', verifyToken, orderController.store)
router.get('/order/index', verifyToken, orderController.index)

module.exports = router