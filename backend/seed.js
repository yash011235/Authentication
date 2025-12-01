// const mongoose = require("mongoose");
// require("dotenv").config();
// const User = require("./models/db");

// mongoose.connect(process.env.MONGO_URI)  // ❗ no extra options
//   .then(async () => {
//     console.log("Connected to MongoDB");

//     const testUser = new User({
//       name: "Test User",
//       email: "test@example.com",
//       password: "password123",
//     });

//     await testUser.save();
//     console.log("Test user saved!");

//     mongoose.connection.close();
//   })
//   .catch(err => {
//     console.error("Error connecting to DB:", err);
//   });
