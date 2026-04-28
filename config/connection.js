const mongoose = require('mongoose');
const connectionString = process.env.MONGODB_URI;

mongoose.connect(connectionString)
  .then((res) => {
    console.log("MongoDB connected");
    console.log("DB Name:", mongoose.connection.name);
  })
  .catch((err) => {
    console.log("MongoDB failed");
    console.log(err);
  });