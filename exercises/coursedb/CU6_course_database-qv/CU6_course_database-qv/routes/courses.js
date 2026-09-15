const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const app = express();
const Course = require("../models/course");
const Instructor = require('../models/instructor')
// instruction: import the course model


/* 
    instruction: 
    - setup GET /: List all courses (utilize populate() to bring in instructor details)
*/

router.get("/", Course.showAllCourse);








// instruction: setup GET /:id: Retrieve details of a specific course by its _id (use populate() for instructor details)








// instruction: setup POST /: Add a new course










// instruction: setup PUT /:id: Modify details of a course by its _id










// instruction: setup DELETE /:id: Remove a course by its `_id`








// instruction: export the router
module.exports = router;