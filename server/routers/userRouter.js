const Router = require('express')
const userController = require('../controllers/userController')
const { verifyToken } = require('../middlewares/authMidlleware')
const router = Router()

router.post('/register', userController.register)
router.post('/login', userController.login)
router.get('/cookie', userController.cookie)
router.get('/profile', verifyToken,  userController.profile)

module.exports = router