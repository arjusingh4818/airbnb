const mongoose=require("mongoose");
const Schema = mongoose.Schema;
const review = require("./review");
const dbURL=process.env.ATLASDB_URL;
main()
.then((res)=>{console.log("connection successful")})
.catch(err => console.log(err));


async function main() {
    await mongoose.connect(dbURL);    
}

const listingSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
   image: {
    url:String,
    filename:String,
   },
    price:{
        type:Number,
        required:true

    },
    location:{
        type:String,
        required:true
    },
    country:{
        type:String,
        required:true
    },
    reviews:[{
        type:Schema.Types.ObjectID,
        ref:"Review",

    }],
    owner:{
        type:Schema.Types.ObjectID,
        ref:"User",

    }
})

const listing = mongoose.model("Listing", listingSchema); // capitalized
module.exports = listing;