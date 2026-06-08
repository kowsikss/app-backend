const mongoose =
  require("mongoose");


const AnimalSchema =
  new mongoose.Schema(

    {

      // =========================
      // BASIC INFO
      // =========================

      cattleId: {

        type: String,

        required: true

      },

      breed: String,

      age: String,

      gender: String,


      // =========================
      // OWNER INFO
      // =========================

      ownerName: String,

      ownerPhone: String,

      state: String,

      city: String,

      pincode: String,


      // =========================
      // MAIN MUZZLE IMAGE
      // =========================

      muzzleImage: {

        type: String,

        required: true

      },


      // =========================
      // BODY IMAGES
      // =========================

      bodyImages: {

        left: String,

        right: String,

        front: String,

        rear: String

      },


      // =========================
      // GPS LOCATION
      // =========================

      gps: {

        latitude: Number,

        longitude: Number

      },


      // =========================
      // VERIFICATION STATUS
      // =========================

      status: {

        type: String,

        enum: [

          "uploaded",

          "verified",

          "denied",

          // old statuses support

          "pending",

          "approved",

          "rejected"

        ],

        default: "uploaded"

      }

    },

    {

      timestamps: true

    }

  );


module.exports =
  mongoose.model(
    "Animal",
    AnimalSchema
  );