const { Schema, model } = require("mongoose");

const CourseSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
       instructor: [
        {
            type: Schema.Types.ObjectId,
            ref: "Instructor",
            required: true,
        },
    ],
    startDate: {
        type: Date,
        required: true,
    },
    endDate: {
        type: Date,
        required: true,
    },
    subject: {
        type: String,
        required: true,
    },
    enrollmentCount: {
        type: Number,
        default: 0,
    },
});

const Course = model("Course", CourseSchema);
module.exports = Course;