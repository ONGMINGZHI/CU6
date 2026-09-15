const { Schema, model } = require('mongoose')
const Course = require("./course")

const InstructorSchema = new Schema({
name: {
    type: String,
    required: true
},
qualification: {
    type: String,
    required: true
},
profile: {
    type: String,
    required: true
},
coursesTaught: {
    type: Number,
    default:0,
    required: true
}



})

const Instructor = model('Instructor', InstructorSchema)
module.exports = Instructor