const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const path = require("path");

require("dotenv").config();

const app = express();


// =======================
// Middleware
// =======================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({

  extended: true

}));


// =======================
// STATIC UPLOADS
// =======================

app.use(

  "/uploads",

  express.static(

    path.join(__dirname, "uploads")

  )

);


// =======================
// MongoDB Connection
// =======================

mongoose.connect(

  process.env.MONGO_URI

)

.then(() => {

  console.log(
    "MongoDB Connected"
  );

})

.catch((err) => {

  console.log(
    "MongoDB Error:",
    err
  );

});


// =======================
// TEST ROUTE
// =======================

app.get("/", (req, res) => {

  res.send(
    "Backend Running Successfully"
  );

});


// =======================
// ROUTES
// =======================

app.use(

  "/api/auth",

  require("./routes/authRoutes")

);

app.use(

  "/api/animals",

  require("./routes/animalRoutes")

);


// =======================
// INVALID ROUTE HANDLER
// =======================

app.use((req, res) => {

  res.status(404).json({

    success: false,

    message: "Route Not Found"

  });

});


// =======================
// SERVER
// =======================

const PORT =
  process.env.PORT || 5000;


app.listen(

  PORT,

  "0.0.0.0",

  () => {

    console.log(
      `Server running on ${PORT}`
    );

  }

);