const mongoose = require('mongoose');
console.log("connectionString testing ", process.env.MONGODB_URI );

const connectionString = `mongodb+srv://aravind:password@cluster0.k0ts2.mongodb.net/cardFlip?retryWrites=true&w=majority&appName=Cluster0`;
console.log("connectionString, connectionString", connectionString);
mongoose.connect(connectionString)
  .then((res) => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.log("MongoDB failed");
    console.log(err);
  });