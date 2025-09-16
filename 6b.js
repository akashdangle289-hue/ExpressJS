const express = require('express');
const app = express()
const port = 3000
app.get('/',(req,res) =>{
    res.send("<h1>Welcome to my Home Page</h1>")
});
app.get('/about',(req,res) =>{
    res.send("<p>This is our About Page</p>")
});
app.get('/contact',(req,res) => {
    res.send("<h1>Contact Us</h1><p>myemail@example.com</p>")
});
app.get('/services',(req,res) => {
    res.send("<h1>Services Provided</h1></br><ul><li>App Development</li><li>IT Consulting</li></ul>")
});
app.listen(port,() => {
   console.log(`Server running at http://localhost:${port}`);
});