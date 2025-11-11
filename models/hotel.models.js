const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema({
  name: String,
  category: String,
  location: String,
  rating: Number,
  reviews: [String],
  website: String,
  phoneNumber: String,
  checkInTime: String,
  checkOutTime: String,
  amenities: [String],
  priceRange: String,
  reservationNeeded: Boolean,
  isParkingAvailable: Boolean,
  isSpaAvailable: Boolean,
  isRestaurantAvailable: Boolean,
  photos: [String],
});

const Hotel = mongoose.model("Hotel", hotelSchema);
module.exports = Hotel;
