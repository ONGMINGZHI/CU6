const express = require("express");
const app = express();
const router = require("./routes/book");

app.use("/", router); //.use is for routing or mounting a route

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});