// Schema Creation
const mongoose = require('mongoose')
const { Schema, model } = mongoose

//This is the normal one
const bookSchema = new Schema({
    title: String,
    author: String,
    genre: String,
    published: Date,
     price: String
})


//You can add data validation like this
// const articleSchema = new Schema({
//     title: {
//         type: String,
//         required: true
//     },
//     content: {
//         type: String,
//         required: true
//     },
//     author: {
//         type: String,
//         required: true
//     },
//     publishDate: {
//         type: Date,
//         required: true,
//         default: () => Date.now()
//     },
// })

// //Schema MiddleWare
// articleSchema.pre('save', async function() {
//     this.publishDate = Date.now();
// })

// Model Creation
const Book = model('Book', bookSchema)
module.exports = Book