const express = require("express");
const session = require("express-session");
const listing = require("../routes/listing.js");
const reivew = require("../routes/review.js")
const flash = require("connect-flash");
const path = require("path");


const app = express();
app.use(flash());


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// express session middleware.
app.use(
    session({secret: "mysupersecretstring", 
        resave: false, 
        saveUninitialized:true})
    );

    // middleware use for the req.session for flash the message.
app.use((req, res, next) => {
    res.locals.successMsg = req.flash("success");
    res.locals.errorMsg = req.flash("error");  // we store in locals variable for flash messages. and better way to use the flash messages.
    next();
})

app.get("/register", (req, res) => {
    let {name = "anonymous"} = req.query;
    req.session.name = name;

    if(name === "anonymous") {
        req.flash("error", "user not registered"); //flash message
    }
    else {
        req.flash("success", "user registered successfully"); //flash message
    }
    res.redirect("/hello");
});

app.get("/hello", (req, res) => {
    res.render("page.ejs", {name: req.session.name,}); 
});

// app.get("/reqcount", (req, res) => {
//     if(req.session.count){
//         req.session.count++;
//     }
//     else{
//         req.session.count = 1;
//     }
//     res.send(`You send a request ${req.session.count} times`);
// })

// app.get("/test", (req, res) => {
//     res.send("test successfull");
// })

app.listen(3000, () => {
    console.log("app is listening port 3000");
})