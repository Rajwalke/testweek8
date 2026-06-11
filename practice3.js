// if use to pass the data from body then this way 

const express = require('express');

const app = express();
app.use(express.json());
app.get("/", (req, res) => {
    res.sendFile("/Users/ADMIN/Desktop/week8/practice3.html");
})

app.post("/sum", (req, res) => {
    let a = parseInt(req.body.a);
    let b = parseInt(req.body.b);

    let sum = a + b;
    res.json({
        ans: sum
    })

})

app.listen(4002);