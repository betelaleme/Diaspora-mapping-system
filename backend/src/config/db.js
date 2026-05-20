require('dotenv').config();
const mongoose = require("mongoose");
const MONGO_URI = process.env.MONGO_URI;

const connectDB = () => {
  return mongoose
    .connect(MONGO_URI)
    .then(() => {
      console.log("MongoDB connected");
    })
    .catch(err => {
      console.error("unable to connect DB!", err);
      throw err; // rethrow so outer try/catch can handle
    });
};

module.exports = connectDB;