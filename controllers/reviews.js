const Listing = require("../models/listing.js");
const Review = require("../models/review.js")


// Post Reveiw route.
module.exports.createReview = async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);

    newReview.author = req.user._id;
    console.log(newReview);

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    req.flash("success", "New Review Created!!");

    res.redirect(`/listings/${listing._id}`);
};

// Delete Review route
module.exports.destroyReview = async (req, res) => {
    let {id, reviewId} = req.params;
    await Listing.findByIdAndUpdate(id,{$pull: {reviews: reviewId}}); // $pull operator remove from an existing array of all instance of a value or values that matched a specified condition.
    await Review.findByIdAndDelete(reviewId);

     req.flash("success", "Review Deleted!!");
    
    res.redirect(`/listings/${id}`);

};