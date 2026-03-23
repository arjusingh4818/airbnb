const mongoose=require("mongoose");
const initdata=require("./data.js");
const listing = require("../models/listing.js");
const User=require("../models/user.js");
const dbURL=process.env.ATLASDB_URL;
main()
.then((res)=>{console.log("connection successful")})
.catch(err => console.log(err));


async function main() {
    await mongoose.connect(dbURL);    
}
const initDB= async ()=>{
    await listing.deleteMany({});
    initdata.data= initdata.data.map((obj)=>({...obj,owner:"68da770de5519b42a9a507b9"}))
    await listing.insertMany(initdata.data);

    console.log("data was initialised");
};
initDB();