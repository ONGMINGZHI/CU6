const express = require("express");
const mongoose = require("mongoose");
const app = express();
const Course = require("./models/course");
const Instructor = require("./models/instructor");

app.use(express.json());

mongoose
    .connect("mongodb://localhost:27017/course-management")
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => {
        console.log(err);
    });

app.get("/courses", async (req, res) => {
    const allCourses = await Course.find({}).populate("instructor");
    res.json(allCourses);
});

app.get("/course/:id", async (req, res) => {
    const id = req.params.id;
    const courseById = await Course.findOne({ _id: id });
    res.json(courseById);
});

app.post("/course", async (req, res) => {
    const newCourse = new Course(req.body);
    await newCourse.save();
    res.json(newCourse);
});

app.put("/updateCourse/:id", async (req, res) => {
    const id = req.params.id;
    const updateCourse = await Course.findOneAndUpdate({ _id: id }, req.body, {
        new: true,
    });
    res.json(updateCourse);
});

app.delete("/deleteCourse/:id", async (req, res) => {
    const id = req.params.id;
    await Course.findOneAndDelete({ _id: id });
    // res.status(204).send("Deleted")
    res.json({ status: "deleted", deleted: true });
});

app.get("/instructors", async (req, res) => {
    const allInstructor = await Instructor.find({})
    res.json(allInstructor);
});

app.get("/instructor/:id", async (req, res) => {
    const id = req.params.id;
    const instructorById = await Instructor.findOne({ _id: id });
    res.json(instructorById);
});


app.post("/course/:p_id/instructor", async (req, res) => {
    const p_id = req.params.p_id;
    const newInstructor = new Instructor(req.body);
    await newInstructor.save();
    const course = await Course.findOneAndUpdate(
        { _id: p_id },
        {$push: { instructor: newInstructor._id,},},
        {
            new: true,
        },
    );

    res.json(course);
});

app.put("/updateInstructor/:id", async (req, res) => {
    const id = req.params.id;
    const updateInstructor = await Instructor.findOneAndUpdate({ _id: id }, req.body, {
        new: true,
    });
    res.json(updateInstructor);
});

app.delete("/deleteInstructor/:id", async (req, res) => {
     const id = req.params.id;
    await Instructor.findOneAndDelete({ _id: id });
    // res.status(204).send("Deleted")
    res.json({ status: "deleted", deleted: true });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});