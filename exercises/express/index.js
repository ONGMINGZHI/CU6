const express = require('express');
const api = require('./api')
const app = express();

let books = [
  { id: 'b1', title: 'Book One', description: 'Description of book one', authorId: 'a1' },
  { id: 'b2', title: 'Book Two', description: 'Description of book two', authorId: 'a2' },
];

let reviews = [
  { id: 'r1', text: 'Amazing book!', bookId: 'b1' },
  { id: 'r2', text: 'Decent read.', bookId: 'b2' },
];

let authors = [
  { id: 'a1', name: 'Author One', bio: 'Bio of Author One' },
  { id: 'a2', name: 'Author Two', bio: 'Bio of Author Two' },
];

// Your routing and controller code goes here
app.use('/', api);

app.get('/books/:bookId', (req, res) => {
    res.send(`Book ID: ${req.params.bookId}`)
})
app.get('/reviews/:reviewId', (req, res) => {
    res.send(`Review ID: ${req.params.reviewId}`)
})
app.get('/authors/:authorId', (req, res) => {
    res.send(`Author ID: ${req.params.authorId}`)
})

app.listen(5000, () => {
  console.log('Bookstore app is running on port 5000');
});