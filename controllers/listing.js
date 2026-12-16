const Listing = require("../models/listing.js");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;

module.exports.index = async (req, res) => {
  const search = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const filter = {};
  if (search) {
    const pattern = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [{ title: pattern }, { location: pattern }];
  }
  const allListing = await Listing.find(filter);
  res.render("listings/index.ejs", { allListing, search });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new");
};

module.exports.showListing = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("owner");
  if (!listing) {
    req.flash("error", "Listing Not Found");
    return res.redirect("/listings");
  }
  // console.log(listing);
  res.render("listings/show.ejs", { listing, mapToken: mapToken?.startsWith("pk.") ? mapToken : "" });
};

module.exports.createListing = async (req, res) => {
  if (!req.file?.path) {
    req.flash("error", "Please upload a photo of your listing.");
    return res.redirect("/listings/new");
  }

  let geometry;
  try {
    const response = await mbxGeocoding({ accessToken: mapToken })
      .forwardGeocode({ query: req.body.listing.location, limit: 1 })
      .send();
    geometry = response.body?.features?.[0]?.geometry;
  } catch {
    req.flash("error", "Location lookup is unavailable. Please try again later.");
    return res.redirect("/listings/new");
  }
  if (!geometry?.coordinates?.length) {
    req.flash("error", "Location not found. Try a more specific city or address.");
    return res.redirect("/listings/new");
  }
  const { path: url, filename } = req.file;
  const listing = req.body.listing;
  listing.owner = req.user._id;
  listing.image = { url, filename };
  listing.geometry = geometry;
  await Listing.create(listing);
  req.flash("success", "New Listing Created");
  res.redirect("/listings");
};

module.exports.editListing = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing Not Found");
    return res.redirect("/listings");
  }
  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");
  res.render("listings/edit", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  if (typeof req.file !== "undefined") {
    const url = req.file.path;
    const filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save();
  }
  req.flash("success", "Listing Updated");
  res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
  const { id } = req.params;
  const deletedListing = await Listing.findByIdAndDelete(id);
  req.flash("success", "Listing Deleted");
  res.redirect("/listings");
};
