const express = require('express');
const router = express.Router();

router.get('/books', (req, res) => {
  res.send('Book Page Route');
});

router.get('/books/:bookId', (req, res) => {
  res.send(`Book ID: ${req.params.bookId}`);
});

router.get('/reviews', (req, res) => {
  res.send('Review Page Route');
});

router.get('/reviews/:reviewId', (req, res) => {
  res.send(`Review ID: ${req.params.reviewId}`);
});

router.get('/authors', (req, res) => {
  res.send('Author Page Route');
});

router.get('/authors/:authorId', (req, res) => {
  res.send(`Author ID: ${req.params.authorId}`);
});

module.exports = router;