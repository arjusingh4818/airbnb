
const { string, required, types, ref } = require("joi");
const mongoose=require("mongoose");
const Schema = mongoose.Schema;
const dbURL=process.env.ATLASDB_URL;
main()
.then((res)=>{console.log("connection successful")})
.catch(err => console.log(err));


async function main() {
    await mongoose.connect(dbURL);    
}

const reviewSchema=new mongoose.Schema({
    
   comment: { type: String, required: true },
    rating:{
        type:Number,
        min:1,
        max:5
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    author:{
        type: Schema.Types.ObjectId,
        ref:"User"
    }
});

module.exports=mongoose.model("Review",reviewSchema);