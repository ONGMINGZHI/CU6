const express = require('express')
const router = express.Router()
const bookController = require('../Controller/bookController')

router.use(express.json())

router.get('/Books', bookController.getAllBooks)
router.get('/book/:id', bookController.getBookById)
router.get('/Reviews', bookController.getAllReviews)
router.get('/review/:id', bookController.getReviewById)
router.get('/Authors', bookController.getAllAuthors)
router.get('/author/:id', bookController.getAuthorById)

module.exports = router