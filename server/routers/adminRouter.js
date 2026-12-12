const Router = require('express')
const { verifyToken, authAdmin } = require('../middlewares/authMidlleware')
const adminController = require('../controllers/adminController')
const router = Router()

router.get('/', verifyToken, authAdmin,  adminController.dashboard)

module.exports = router