// Express
const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Home Page");
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});


// Mongoose
// Schema Creation
// const mongoose = require('mongoose')
// const { Schema, model } = mongoose
const { Schema, model } = require('mongoose')


//This is the normal one
// const articleSchema = new Schema({
//     title: String,
//     content: String,
//     author: String,
//     publishedDate: Date
// })


//You can add data validation like this
const articleSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    publishDate: {
        type: Date,
        required: true,
        default: () => Date.now()
    },
})

//Schema MiddleWare
articleSchema.pre('save', async function() {
    this.publishDate = Date.now();
})

// Model Creation
const Article = model('Article', articleSchema)
module.exports = Article

// ***CU6 exam ***(CU6/exercise/mongoose-netflix/controllers/tvShow Controller)
exports.showAllTVShows = async (req, res) => {
    try {
        // 1. Destructure potential query parameters from req.query
        const { genre, rating, premiere_year } = req.query;

        // 2. Initialize a dynamic filter object
        const filter = {};

        // 3. Add parameters only if they exist
        if (genre) {
            filter.genre = { $regex: genre, $options: "i" }; // Case-insensitive search
        }
        if (premiere_year) {
            filter.premiere_year = premiere_year;
        }
        if (rating) {
            filter.rating = { $gte: Number(rating) }; // Greater than or equal to
        }

        console.log(filter)

        // 4. Pass the combined filter object to Mongoose
         const tvShows = await TVShow.find(filter);
        // const tvShows = await TVShow.find({})

        res.status(200).json(tvShows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// exam --cors(BEW.3 /LESSONS/backend/cors/index)
// need add 
const cors = require("cors") //on top

const corsHandler = cors({
    origin: "*",
    methods: "GET,POST,PUT,DELETE",
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 200,
    preflightContinue: true,
});

app.use(corsHandler); 