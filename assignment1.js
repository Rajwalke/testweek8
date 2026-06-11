//Create a middleware function that logs each incoming request’s HTTP method, URL, and timestamp to the console
const express = require('express');
const app = express();
app.use(express.json());
let count = 0;
function checktype(req, res, next) {
    const url = req.url;
    const method = req.method;
    const time = new Date().toISOString();

    console.log(`[${time}] ${method} ${url}`);
    count++;
    next();


}
app.get("/", (req, res) => {
    res.sendFile("/Users/ADMIN/Desktop/week8/assignment1.html");
})
app.get("/sum/:a/:b", checktype, (req, res) => {
    const a = parseInt(req.params.a);
    const b = parseInt(req.params.b);
    const ans = a + b;

    console.log("SUM IS ", ans);
    res.send({
        ans: ans
    })
});

app.get("/check", (req, res) => {
    res.json({
        ans: count
    });
})

app.post('/sum2', (req, res) => {
    const a = parseInt(req.body.a);
    const b = parseInt(req.body.b);

    const ans = a * b;
    res.json({
        ans: ans
    })

})

app.listen(4000);