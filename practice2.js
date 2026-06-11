const express = require('express');
// for running frontend and backend on same port then we use this type 
const app = express();
// app.use((req, res, next) => {
//     res.header('Access-Control-Allow-Origin', '*');
//     res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
//     next();
// });
// app.use(express.json());
app.get("/", (req, res) => {
    console.log("Hell")
    res.sendFile("/Users/ADMIN/Desktop/week8/practice2.html");
})
app.use(function (req, res, next) {
    console.log("request");
    next();
})

app.get('/sum', (req, res) => {
    let a = parseInt(req.query.a);
    let b = parseInt(req.query.b);
    let sum = a + b;
    res.send({
        sum: sum
    })
})

app.get('/sum2/:a/:b', (req, res) => {
    let a = parseInt(req.params.a);
    let b = parseInt(req.params.b);
    let sum = a + b;
    res.send({
        sum: sum
    })
})

app.listen(4002);