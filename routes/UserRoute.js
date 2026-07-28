const express = require('express')

const router = express.Router()
const {registeruser, loginuser} = require('../controllers/Usecontroller')

router.post('/register',registeruser)
router.post('/login',loginuser)


module.exports = router