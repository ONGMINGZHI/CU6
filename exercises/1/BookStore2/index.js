const express = require('express')
const app = express()
const mongoose = require('mongoose')
const Book = require('./models/Books')

// const createNewBook = async () => {
//     const book = new Book({
//         title: "New Article from Mongoose",
//         author: "John Doe",
//         genre: "action",
//         published: "1999"
//     })
//     // Insert the Article into your MongoDB Database
//     await book.save()
// }

const updateBook = async () => {
    const book = await Book.findOne({ title: "The Great Gatsby" })
    console.log(book)
    book.price = "$10"
    await book.save()
    console.log(book)

    const book2 = await Book.findOne({ title: "A Brief History Of Time" })
    book2.published = "1987"
    await book2.save()
    console.log(book2)
}

const deletebook = async () => {
    const book = await Book.deleteOne({ title: "To Kill A Mocking Bird" })
    console.log(book)
}

mongoose
    .connect("mongodb://localhost:27017/bookstore")
    .then(() => {
        console.log("MongoDB Connected")

        updateBook()
        deletebook()
    })
    .catch((err) => console.log(err))

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Server is listening at http://localhost:${PORT}`)
})