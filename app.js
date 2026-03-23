if(process.env.NODE_ENV != "production"){
  require("dotenv").config();
}
console.log(process.env);
const express=require("express");
const app=express();
const Listing=require("./models/listing.js");
const mongoose=require("mongoose");
const ejsMate=require("ejs-mate");
const path=require("path");
const methodoverride=require("method-override");
const asyncWrap=require("./utils/asyncWrap.js");
const ExpressError=require("./utils/errorhandler.js");
const {listingSchema , reviewSchema}=require("./Schema.js");
const Review=require("./models/review.js");
const listingRouter=require("./routes/route.js");
const reviewRouter = require("./routes/review.js");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/user.js");
 const user = require("./models/user.js");
const userRouter = require("./routes/user.js");
const session = require("express-session");
const flash = require("connect-flash");
const cookieParser = require('cookie-parser');
const dbURL=process.env.ATLASDB_URL;
const MongoStore = require("connect-mongo").default;

app.use(cookieParser());
main()
.then((res)=>{console.log("connection successful")})
.catch(err => console.log(err));
async function main() {
    await mongoose.connect(dbURL);    
}

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"/public")));
app.use(express.urlencoded({extended:true}));
app.use(methodoverride("_method"));
app.engine('ejs',ejsMate);

const store = MongoStore.create({
  mongoUrl: dbURL,  
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600, 
});
store.on("error",()=>{
  console.log("ERROR in mongo store",err);
})
const sessionOptions={
  store,
  secret: process.env.SECRET,
   resave:false,
  saveUninitialized:false,
  cookie:{
    expires: new Date(Date.now() + 7*24*60*60*1000),
    maxAge:7*24*60*60*1000,
  httpOnly: true,
    secure: false, 
    sameSite: "lax"
  }
}
app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currentUser=req.user;
  next();
});




passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use("/listings",listingRouter);
app.use("/reviews",reviewRouter);
app.use("/",userRouter);



app.use((err, req, res, next) => {
  console.error("Caught error:", err);
  if (res.headersSent) {
    console.warn("Headers already sent, skipping response");
    return next(err);
  }
  let { statusCode = 500, message = "something went wrong" } = err;
  res.status(statusCode).send(message);
});
// app.use((req, res, next) => {
//   console.log("Cookies:", req.cookies);
//   console.log("Session:", req.session);
//   next();
// });

app.use((req, res, next) => {
  console.log("Cookies:", req.cookies);
  next();
});


app.listen(8080,()=>{
    console.log("server is working properly");
})