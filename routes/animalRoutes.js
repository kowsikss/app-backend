const express = require("express");

const router = express.Router();

const Animal =
  require("../models/Animal");

const upload =
  require("../middleware/upload");


// =========================
// CREATE ANIMAL
// =========================

router.post(

  "/create",

  upload.fields([

    {
      name: "muzzleImage",
      maxCount: 1
    },

    {
      name: "leftImage",
      maxCount: 1
    },

    {
      name: "rightImage",
      maxCount: 1
    },

    {
      name: "frontImage",
      maxCount: 1
    },

    {
      name: "rearImage",
      maxCount: 1
    }

  ]),

  async (req, res) => {

    try {

      console.log(req.body);

      console.log(req.files);


      // =========================
      // REQUIRED CHECK
      // =========================

      if (
        !req.files ||
        !req.files.muzzleImage
      ) {

        return res.status(400).json({

          success: false,

          message:
            "Muzzle Image Missing"

        });

      }


      // =========================
      // CREATE
      // =========================

      const animal = new Animal({

        cattleId:
          req.body.cattleId,

        breed:
          req.body.breed,

        age:
          req.body.age,

        gender:
          req.body.gender,

        ownerName:
          req.body.ownerName,

        ownerPhone:
          req.body.ownerPhone,

        state:
          req.body.state,

        city:
          req.body.city,

        pincode:
          req.body.pincode,


        // =========================
        // IMAGES
        // =========================

        muzzleImage:

          `uploads/${req.files.muzzleImage[0].filename}`,


        bodyImages: {

          left:

            req.files.leftImage?.[0]

              ? `uploads/${req.files.leftImage[0].filename}`

              : "",


          right:

            req.files.rightImage?.[0]

              ? `uploads/${req.files.rightImage[0].filename}`

              : "",


          front:

            req.files.frontImage?.[0]

              ? `uploads/${req.files.frontImage[0].filename}`

              : "",


          rear:

            req.files.rearImage?.[0]

              ? `uploads/${req.files.rearImage[0].filename}`

              : ""

        },


        // =========================
        // GPS
        // =========================

        gps: {

          latitude:
            req.body.latitude,

          longitude:
            req.body.longitude

        },


        // =========================
        // STATUS
        // =========================

        status: "uploaded"

      });


      await animal.save();


      res.json({

        success: true,

        message:
          "Animal Uploaded Successfully",

        animal

      });

    }

    catch (err) {

      console.log(
        "CREATE ERROR:",
        err
      );

      res.status(500).json({

        success: false,

        error: err.message

      });

    }

  }

);


// =========================
// GET ALL
// =========================

router.get(

  "/all",

  async (req, res) => {

    try {

      const animals =

        await Animal.find()

          .sort({

            createdAt: -1

          });

      res.json(animals);

    }

    catch (err) {

      console.log(err);

      res.status(500).json({

        error: err.message

      });

    }

  }

);


// =========================
// UPDATE STATUS
// =========================

router.put(

  "/status/:id",

  async (req, res) => {

    try {

      const animal =

        await Animal.findById(
          req.params.id
        );

      if (!animal) {

        return res.status(404).json({

          success: false,

          message:
            "Animal Not Found"

        });

      }


      animal.status =
        req.body.status;


      await animal.save();


      res.json({

        success: true,

        message:
          "Status Updated",

        animal

      });

    }

    catch (err) {

      console.log(
        "STATUS ERROR:",
        err
      );

      res.status(500).json({

        success: false,

        error: err.message

      });

    }

  }

);


// =========================
// DELETE
// =========================

router.delete(

  "/delete/:id",

  async (req, res) => {

    try {

      await Animal.findByIdAndDelete(
        req.params.id
      );

      res.json({

        success: true,

        message:
          "Animal Deleted"

      });

    }

    catch (err) {

      console.log(err);

      res.status(500).json({

        error: err.message

      });

    }

  }

);


module.exports = router;