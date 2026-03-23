const express=require("express");
const router=express.Router();
const asyncWrap=require("../utils/asyncWrap.js");
const ExpressError=require("../utils/errorhandler.js");
const Listing=require("../models/listing.js");
const {listingSchema , reviewSchema}=require("../Schema.js");
const {isLoggedIn,isOwner}=require("../views/users/middleware.js");
const listing = require("../models/listing.js");
const listingController=require("../controller/listing.js");
const multer=require("multer");
const { env } = require("process");
const {storage}=require("../cloudConfig.js")
const upload = multer({ storage})

const validateListing=(req,res,next)=>{
  let {error}=listingSchema.validate(req.body);
  console.log(error);
  if(error){
    throw new ExpressError(400,error);
  }else{
    next();
  }
}

//index route
router.get('/',asyncWrap(listingController.index));

//new route
router.get("/new", isLoggedIn,(req,res)=>{
  res.render("listings/new");
})

//create route
router.post("/",validateListing,isLoggedIn,upload.single("listing[image]"),asyncWrap(listingController.create));


//show route
router.get("/:id",isLoggedIn,asyncWrap(listingController.show));

//edit route
router.get("/:id/edit",isLoggedIn,isOwner,asyncWrap(listingController.edit));

//update route
router.put("/:id",isLoggedIn,isOwner,upload.single("listing[image]"),validateListing,asyncWrap(listingController.update));

//delete route
router.delete("/:id",isLoggedIn,isOwner,asyncWrap(listingController.Delete));

module.exports = router;