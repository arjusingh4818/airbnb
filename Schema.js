const joi=require("joi");
const listing = require("./models/listing");
const review = require("./models/review");
module.exports.listingSchema= joi.object({
     listing:joi.object({
        title:joi.string().required(),
        description:joi.string().required(),
        location:joi.string().required(),
       country:joi.string().required(),
        price:joi.number().required().min(0),
       image: joi.object({
        url: joi.string().allow(''),
        filename: joi.string().optional()
  }).optional() 
    })
})

module.exports.reviewSchema = joi.object({
   review:joi.object({
      rating:joi.number().required(),
      comment:joi.string().required()
   }).required()
})