const express = require("express");
const app = express();

const { initializeDatabase } = require("./db/db.connect");

const cors = require("cors");

const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

const Hotel = require("./models/hotel.models");

app.use(express.json());

initializeDatabase();

// const newHotel = {
//   name: "Sunset Resort",
//   category: "Resort",
//   location: "12 Main Road, Anytown",
//   rating: 4.0,
//   reviews: [],
//   website: "https://sunset-example.com",
//   phoneNumber: "+1299655890",
//   checkInTime: "2:00 PM",
//   checkOutTime: "11:00 AM",
//   amenities: [
//     "Room Service",
//     "Horse riding",
//     "Boating",
//     "Kids Play Area",
//     "Bar",
//   ],
//   priceRange: "$$$$ (61+)",
//   reservationsNeeded: true,
//   isParkingAvailable: true,
//   isWifiAvailable: true,
//   isPoolAvailable: true,
//   isSpaAvailable: true,
//   isRestaurantAvailable: true,
//   photos: [
//     "https://example.com/hotel2-photo1.jpg",
//     "https://example.com/hotel2-photo2.jpg",
//   ],
// };

async function saveHotel(hotel) {
  try {
    const hotelData = new Hotel(hotel);
    await hotelData.save();
    // console.log("Hotel saved successfully", hotelData);
    return hotelData;
  } catch (error) {
    throw error;
  }
}

app.post("/hotels", async (req, res) => {
  try {
    const hotel = await saveHotel(req.body);
    return res
      .status(201)
      .json({ message: "Hotel saved successfully", hotel: hotel });
  } catch (error) {
    return res.status(500).json({ error: "Error while saving hotel in DB" });
  }
});

async function getHotels() {
  try {
    const allHotels = await Hotel.find();
    // console.log("All Hotels:", allHotels);
    return allHotels;
  } catch (error) {
    throw error;
  }
}

app.get("/hotels", async (req, res) => {
  try {
    const hotels = await getHotels();
    if (hotels.length <= 0) {
      return res.status(404).json({ error: "Hotel not found" });
    } else {
      return res.status(200).json(hotels);
    }
  } catch (error) {
    return res.status(500).json({ error: "Error while fetching data from DB" });
  }
});

async function getHotelsByName(name) {
  try {
    const hotelByName = await Hotel.find({ name: name });
    if (hotelByName.length > 0) {
      //   console.log("Hotel Found:", hotelByName);
      return hotelByName;
    } else {
      console.log("No hotel found with the given name.");
    }
  } catch (error) {
    throw error;
  }
}

app.get("/hotels/:hotelName", async (req, res) => {
  try {
    const hotel = await getHotelsByName(req.params.hotelName);
    if (hotel) {
      return res.status(200).json(hotel);
    } else {
      return res.status(404).json({ error: "Hotel not found" });
    }
  } catch (error) {
    return res.status(500).json({ error: "Error while fetching data from DB" });
  }
});

async function hotelOfferParking() {
  try {
    const hotelsWithParking = await Hotel.find({ isParkingAvailable: true });
    if (hotelsWithParking.length > 0) {
      console.log("Hotels with Parking Available:", hotelsWithParking);
    } else {
      console.log("No hotels found with parking available.");
    }
  } catch (error) {
    throw error;
  }
}
// hotelOfferParking();

async function hotelAvailabeRestaurant() {
  try {
    const hotels = await Hotel.find({ isRestaurantAvailable: true });
    if (hotels.length > 0) {
      console.log("Hotels with Restaurant Available:", hotels);
    } else {
      console.log("No hotels found with restaurant available.");
    }
  } catch (error) {
    throw error;
  }
}

// hotelAvailabeRestaurant();

async function hotelByCategory(category) {
  try {
    const hotels = await Hotel.find({ category: category });
    if (hotels.length > 0) {
      //   console.log(`Hotels in category ${category}:`, hotels);
      return hotels;
    } else {
      console.log(`No hotels found in category ${category}.`);
    }
  } catch (error) {
    throw error;
  }
}

app.get("/hotels/category/:hotelCategory", async (req, res) => {
  try {
    const hotels = await hotelByCategory(req.params.hotelCategory);
    if (hotels) {
      return res.status(200).json(hotels);
    } else {
      return res.status(404).json({ error: "Hotel not found" });
    }
  } catch (error) {
    return res.status(500).json({ error: "Error while fetching data from DB" });
  }
});

async function hotelByPriceRange(priceRange) {
  try {
    const hotels = await Hotel.find({ priceRange: priceRange });
    if (hotels.length > 0) {
      console.log(`Hotels in price range ${priceRange}:`, hotels);
    } else {
      console.log(`No hotels found in price range ${priceRange}.`);
    }
  } catch (error) {
    throw error;
  }
}
// hotelByPriceRange("$$$$ (61+)");

async function hotelByRating(rating) {
  try {
    const hotels = await Hotel.find({ rating: rating });
    if (hotels.length > 0) {
      //   console.log(`Hotels with rating ${rating} or higher:`, hotels);
      return hotels;
    } else {
      console.log(`No hotels found with rating ${rating} or higher.`);
    }
  } catch (error) {
    throw error;
  }
}

app.get("/hotels/rating/:hotelRating", async (req, res) => {
  try {
    const hotels = await hotelByRating(req.params.hotelRating);
    if (hotels) {
      return res.status(200).json(hotels);
    } else {
      return res.status(404).json({ error: "Hotel not found" });
    }
  } catch (error) {
    return res.status(500).json({ error: "Error while fetching data from DB" });
  }
});

async function hotelByPhoneNumber(phoneNumber) {
  try {
    const hotel = await Hotel.find({ phoneNumber: phoneNumber });
    if (hotel) {
      //   console.log("Hotel Found:", hotel);
      return hotel;
    } else {
      console.log("No hotel found with the given phone number.");
    }
  } catch (error) {
    throw error;
  }
}

app.get("/hotels/directory/:phoneNumber", async (req, res) => {
  try {
    const hotel = await hotelByPhoneNumber(req.params.phoneNumber);
    if (hotel) {
      return res.status(200).json({ hotel });
    } else {
      return res.status(400).json({ error: "Hotel not found" });
    }
  } catch (error) {
    return res.status(500).json({ error: "Error while fetching data from DB" });
  }
});

async function updateHotelById(hotelId, updateData) {
  try {
    const updatedHotel = await Hotel.findByIdAndUpdate(hotelId, updateData, {
      new: true,
    });
    // console.log("Updated Hotel: ", updatedHotel);
    return updatedHotel;
  } catch (error) {
    console.log("Error while updating Hotel data: ", error);
  }
}
// updateHotelById("68dc7efe88230b443c55ded3", { checkOutTime: "11 AM" });

app.post("/hotels/:hotelId", async (req, res) => {
  try {
    const updatedHotel = await updateHotelById(req.params.hotelId, req.body);
    if (updatedHotel) {
      res.status(200).json({
        message: "Hotel updated successfully",
        updatedHotel: updatedHotel,
      });
    }
  } catch (error) {
    res.status(500).json({ error: "Error while updating Hotel" });
  }
});

async function updateHotelByName(name, updateData) {
  try {
    const updatedHotel = await Hotel.findOneAndUpdate(
      { name: name },
      updateData,
      {
        new: true,
      }
    );
    console.log("Updated Hotel: ", updatedHotel);
  } catch (error) {
    console.log("Error while updating Hotel data: ", error);
  }
}
// updateHotelByName("Sunset Resort", { rating: 4.2 });

async function updateHotelByPhoneNumber(phoneNumber, updateData) {
  try {
    const updatedHotel = await Hotel.findOneAndUpdate(
      { phoneNumber: phoneNumber },
      updateData,
      {
        new: true,
      }
    );
    console.log("Updated Hotel: ", updatedHotel);
  } catch (error) {
    console.log("Error while updating Hotel data: ", error);
  }
}
// updateHotelByPhoneNumber("1299655890", { phoneNumber: "+1997687392" });

async function deleteHotelById(hotelId) {
  try {
    const deletedHotel = await Hotel.findByIdAndDelete(hotelId);
    // console.log("Deleted Hotel: ", deletedHotel);
    return deletedHotel;
  } catch (error) {
    console.log("Error while deleting Hotel data: ", error);
  }
}

app.delete("/hotels/:hotelId", async (req, res) => {
  try {
    const deletedHotel = await deleteHotelById(req.params.hotelId);
    if (deletedHotel) {
      return res.status(200).json({ message: "Hotel deleted successfully" });
    }
  } catch (error) {
    return res.status(500).json({ error: "Error while deleting data" });
  }
});

async function deleteHotelByName(phoneNumber) {
  try {
    const deletedHotel = await Hotel.findOneAndDelete({
      phoneNumber: phoneNumber,
    });
    console.log("Deleted Hotel: ", deletedHotel);
  } catch (error) {
    console.log("Error while deleting Hotel data: ", error);
  }
}
// deleteHotelByName("+1234555890");

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
