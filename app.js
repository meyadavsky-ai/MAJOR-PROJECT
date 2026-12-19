if(process.env.NODE_ENV != "production") {
    require('dotenv').config();
}
 
const express = require("express");
const mongoose = require("mongoose");
const path = require("path"); // to join the ejs file.
const methodOverride = require("method-override");  // use post request to convert into put request.
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
const app = express(); 


// connection with mongoose database.
//const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

const dbUrl = process.env.ATLASDB_URL; // mongoAtlas url .

main()
.then(() => {
    console.log("sucessfully connected with database");
})
.catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect(dbUrl);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true})); // for usese the post route.
app.use(methodOverride("_method"));  // use for methodOverride.
app.engine("ejs", ejsMate);  // use for ejs-mate.
app.use(express.static(path.join(__dirname, "/public"))); // use for static public folder for css.


const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24*3600,
});

store.on("error", (err) => {
    console.log("error in mongo store session", err)
});

// use the express-session.
const sessionOptions = {
    store,
    secret: process.env.SECRET ,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true
    }
}

// home route. 
// app.get("/", (req, res) => {
//     res.send("Hii, i am root");
// }); 

app.use(session(sessionOptions)); // use express-session.
app.use(flash()) // use the connect-flash.

//passport ko use karne se pahle usse initlize karna padega.
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// middleware for the connect-flash.
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})

// demouser passport.
// app.get("/demouser", async(req, res) => {
//     let fakeUser = new User({
//         email: "meyadavsonu@gmail.com", 
//         username: "sonuyadav",
//     });
//     let registeredUser = await User.register(fakeUser, "sky07");
//     res.send(registeredUser);
// }); 

app.use("/listings", listingRouter); // router/listings
app.use("/listings/:id/reviews", reviewRouter); // router/reviews
app.use("/", userRouter);

app.all("/", (req, res, next)=> {
    next(new ExpressError(404, "page not found"));
})



// error handle middleware
app.use((err, req, res, next) => {
    let {statusCode = 500, message = "something went wrong"} = err;
    res.status(statusCode).render("error.ejs" ,{message});
 
});

app.listen(8080, () => {
    console.log("app is listening in port 8080")
});




