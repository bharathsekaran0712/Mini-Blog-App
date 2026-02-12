const express = require('express')
const router = express.Router()

const userControllers = require('../controllers/user')

router.post("/User/createPost",userControllers.Createpost)

router.get("/User/getAllpost",userControllers.getAllpost)

router.get("/User/getSinglepost/:id",userControllers.getSinglepost)

router.put("/:id",userControllers.updatePost)

router.delete("/:id",userControllers.deletePost)


module.exports = router