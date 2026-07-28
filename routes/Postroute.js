const express = require('express')
const authmiddleware = require('../middleware/authMiddleware')
const { getallposts, createpost, getsinglepost, updatepost, deletepost } = require('../controllers/Postcontroller')

const router = express.Router()

router.post('/', authmiddleware,createpost)
router.get('/',getallposts)
router.get('/:id',getsinglepost)
router.put('/:id',authmiddleware,updatepost)
router.delete('/:id',authmiddleware,deletepost)


module.exports = router