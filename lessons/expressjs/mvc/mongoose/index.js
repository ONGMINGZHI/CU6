const express = require('express')
const app = express()
const mongoose = require('mongoose')
const Article = require('./models/Articles')


//async , so this function can use await
const createNewArticle = async () => {
    const article = new Article({
        title: "New Article from Mongoose",
        content: "Content for the new Article from Mongoose",
        author: "John Doe",
        publishedDate: "2026-08-20"
    })

    const article2 = new Article({
        title: "New Article from Mongoose",
        content: "Content for the newest Article from Mongoose",
        author: "Crocodile Doe",
        publishedDate: "2026-08-20"
    })
    // Insert the Article into your MongoDB Database
    await article.save()
    await article2.save()
}

const readOneArticle = async () => {
    const firstArticle = await Article.findOne({})  //oldest article
    console.log(firstArticle)
}

const readLastArticle = async () => {
    const lastArticle = await Article.findOne().sort({_id: -1}) // _id: -1 = descending order * Mongo DB usually use _id, not id
    console.log(lastArticle)
}

// const updateArticle = async () => {
//     const article = await Article.findOne({})
//     console.log(article)
//     article.title = "Changeed Article Title from Mongoose!"
//     await article.save()
//     console.log(article)
// }

const deleteArticle = async () => {
    const article = await Article.deleteOne({ author: "John Doe"})
    console.log(article)
}

mongoose
    //.connect is asynchronous , need to wait for MongoDB to successfully connect
    .connect("mongodb://localhost:27017/cms")
    .then(() => {
        console.log("MongoDB Connected")
        createNewArticle()
        readOneArticle() //_v is for versioning
        readLastArticle()
        // updateArticle()
        deleteArticle()

    })
    .catch((err) => console.log(err))

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Server is listening at http://localhost:${PORT}`)
})