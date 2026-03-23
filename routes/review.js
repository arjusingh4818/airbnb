const express=require("express");
const router=express.Router();
const asyncWrap=require("../utils/asyncWrap.js");
const ExpressError=require("../utils/errorhandler.js");
const Listing=require("../models/listing.js");
const {reviewSchema}=require("../Schema.js");
const reviewController=require("../controller/review.js");
const validateReview=(req,res,next)=>{
  let {error}=reviewSchema.validate(req.body);
  console.log(error);
  if(error){
    throw new ExpressError(400,error);
  }else{
    next();
  }
}

//reviews-post route
router.post("/:id/reviews",validateReview,asyncWrap(reviewController.create));

module.exports=router;
