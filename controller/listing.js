const listing=require("../models/listing");
const multer=require("multer");
const { env } = require("process");
const upload = multer({ dest: 'uploads/' })
module.exports.index= async (req, res) => {
  try {
    const alllistings = await listing.find();
    res.render('listings/index', { alllistings });
  } catch (err) {
    console.error("Error fetching listings:", err);
    res.status(500).send("server error: " + err.message);
  }
}
module.exports.create=async (req,res)=>{
  let url=req.file.path;
  let filename=req.file.filename;
 const newListings=new listing(req.body.listing);
  newListings.owner=req.user._id;
  newListings.image={url,filename};
   await newListings.save();
  req.flash("success","new listings created!");
  res.redirect("/listings");
  
}

module.exports.show = async (req, res) => {
  const { id } = req.params;
  console.log("ID received:", id);
  
  try {
    const list = await listing.findById(id).populate("reviews").populate("owner");

    if (!list) {
      req.flash("error", "Listing you requested does not exist.");
      return res.redirect("/listings");
    }

    res.render("listings/show", { listing: list });
  } catch (err) {
    console.error("Error fetching listing:", err);
    req.flash("error", "Invalid listing ID or server error.");
    res.redirect("/listings");
  }
};


module.exports.edit=(async (req,res)=>{
   const { id } = req.params;
  const list = await listing.findById(id);

  
  if (!list) {
    throw new ExpressError(404, "Listing not found");
  }
  res.render("listings/edit", { listing: list });
})

module.exports.update=(async (req,res)=>{
  const { id } = req.params;
  let updatedlisting=await listing.findByIdAndUpdate(id,{...req.body.listing});
  if(typeof req.file !== "undefined"){
      let url=req.file.path;
  let filename=req.file.filename;
  updatedlisting.image={url,filename};
  }
  req.flash("success","listings updated!");
  res.redirect(`/listings/${id}`);
})
module.exports.Delete=async (req,res)=>{
   const { id } = req.params;
   let delListing=await listing.findByIdAndDelete(id);
   console.log(delListing);
   req.flash("success","listings deleted!");
   res.redirect("/listings");
}