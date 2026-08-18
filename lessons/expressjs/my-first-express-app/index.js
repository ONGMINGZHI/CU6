const express = require('express') //import express
const app =express() //create server that called app using express

//Middleware function
app.use((req, res, next) => {
  console.log(`Request method: ${req.method}, Request URL: ${req.url}`);
  next();
});

            //Request,Response
app.get('/', (req, res) => {
  res.send('Hello, world!'); //Response SENDS "Hello.world!"
});

app.get('/info', (req, res) => {
  res.send("Information Page"); 
});

app.get('/profile', (req, res) => {
  res.send("Profile page"); 
});

const PORT =5000 //Declare the port as a number
app.listen(PORT, () => { //Use the port
    //Console logs after the server starts listening
  console.log(`Server is running at http://localhost:${PORT}`);
});