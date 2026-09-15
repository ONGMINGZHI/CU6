const express = require('express')
const app = express()
const mongoose = require('mongoose')
const Movie = require('./models/Movies')

const updateMovie = async () => {

 const movie = await Movie.findOne({ title: "Ocean's Twelve" })
     movie.rating = "7.0"
    await movie.save()
    console.log(movie)

  const movie2 = await Movie.findOne({ title: "Inception" })

     movie2.budget = "$160 million"
    await movie2.save()
    console.log(movie2)
}

const createMovie = async () => {
    const movie = new Movie({
        title: "Eternal Sunshine of the Spotless Mind",
        director: "Michel Gondry",
        release_year: 2004,
        genre: "Romance",
        rating: 8.3
    })

    await movie.save()
    console.log("New movie created:", movie)
}

const deleteMovie = async () => {
    const result = await Movie.deleteMany({
        rating: { $lt: 7.5 }  //$lt is a MongoDB special operator that means less than
    })

    console.log("Deleted movies:", result)
}

mongoose
    .connect("mongodb://localhost:27017/netflix")
    .then(async () => {
        console.log("MongoDB Connected")

       updateMovie()
       createMovie()
       deleteMovie()
    })
    .catch((err) => console.log(err))

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Server is listening at http://localhost:${PORT}`)
})