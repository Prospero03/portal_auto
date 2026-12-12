const Router = require('express')
const { verifyToken, authAdmin } = require('../middlewares/authMidlleware')
const adminController = require('../controllers/adminController')
const orderController = require('../controllers/orderController')
const reviewController = require('../controllers/reviewController')
const router = Router()

router.get('/', verifyToken, authAdmin,  adminController.dashboard)

router.get('/order/index', verifyToken, authAdmin,  orderController.indexAdmin)
router.get('/order/show/:id', verifyToken, authAdmin,  orderController.show)
router.patch('/order/update/:id', verifyToken, authAdmin,  orderController.update)

router.get('/review/index', verifyToken, authAdmin, reviewController.index)

module.exports = router