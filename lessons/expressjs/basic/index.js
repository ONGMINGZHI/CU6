const express = require("expresss");
const app = express();

app.get("/", (req, res) => {
    res.send("Home Page");
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
