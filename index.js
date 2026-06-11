
// create http sever for the add div multiple and subtract

// const express = require('express');

// const app = express();

// app.get("/sum", (req, res) => {
//     const a = parseInt(req.query.a);//string 1
//     const b = parseInt(req.query.b);//string 2
//     const sum = a + b;
//     // res.json({
//     //     ans: sum
//     // })
//     res.send("<b>Sum is: " + sum + "</b>");
// });
// app.get("/sum/:a/:b", (req, res) => {
//     const a = parseInt(req.params.a);//string 1
//     const b = parseInt(req.params.b);//string 2
//     const sum = a + b;
//     // res.json({
//     //     ans: sum
//     // })
//     res.send("<b>Sum is: " + sum + "</b>");
// });

// app.get("/multiple/:a/:b", (req, res) => {
//     const a = parseInt(req.params.a);
//     const b = parseInt(req.params.b);

//     res.json({
//         ans: a * b,
//     })

// })

// app.get("/", (req, res) => {
//     res.send("<html><p>Namste</p></html>")
// })

// app.listen(3000);

const express = require("express");

const app = express();

// app.use("/sum", (req, res) => {
//     let a = parseInt(req.query.a);
//     let b = parseInt(req.query.b);
//     const sum = a + b;
//     res.send(`Total sum in ${sum}`);

// })
app.get("/", (req, res) => {
    res.sendFile("/Users/ADMIN/Desktop/week8/check.html");
})
app.get("/mul/:a/:b", (req, res) => {
    let a = parseInt(req.params.a);
    let b = parseInt(req.params.b);

    let mul = a * b;
    // res.send("multiplication of " + a + "*" + b + "=" + mul);
    res.json({
        ans: mul
    })
})

app.get("/sub/:a/:b", (req, res) => {
    let a = parseInt(req.params.a);
    let b = parseInt(req.params.b);
    let ans;
    if (a > b) {
        ans = a - b;
    } else {
        ans = b - a
    }

    res.json({
        ans: ans
    })

})
app.use(express.json());
app.post("/sum", (req, res) => {
    let a = parseInt(req.body.a);
    let b = parseInt(req.body.b);

    let ans = a + b;

    res.json({
        ans: ans
    })


})

// app.use("/sum", (req, res) => {
//     let a = parseInt(req.query.a);
//     let b = parseInt(req.query.b);
//     const sum = a + b;
//     res.send(`Total sum in ${sum}`);

// })

app.listen(4000);