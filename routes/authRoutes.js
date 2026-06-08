const express = require("express");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const router = express.Router();

const User = require("../models/User");


// =========================
// REGISTER
// =========================

router.post("/register", async (req, res) => {

  try {

    const {
      name,
      email,
      password,
      role
    } = req.body;


    // CHECK USER

    const existingUser =
      await User.findOne({ email });

    if (existingUser) {

      return res.status(400).json({

        message: "User already exists"

      });

    }


    // HASH PASSWORD

    const hashedPassword =
      await bcrypt.hash(password, 10);


    // CREATE USER

    const newUser = new User({

      name,
      email,
      password: hashedPassword,
      role

    });


    await newUser.save();


    res.json({

      success: true,

      message:
        "User Registered Successfully"

    });

  }

  catch (err) {

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});


// =========================
// LOGIN
// =========================

router.post("/login", async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;


    console.log(
      "Login Attempt:",
      email
    );


    // FIND USER

    const user =
      await User.findOne({ email });

    if (!user) {

      return res.status(400).json({

        message: "User not found"

      });

    }


    // PASSWORD CHECK

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {

      return res.status(400).json({

        message: "Invalid password"

      });

    }


    // TOKEN

    const token = jwt.sign(

      {
        id: user._id
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "7d"
      }

    );


    res.json({

      success: true,

      token,

      user: {

        id: user._id,

        name: user.name,

        email: user.email,

        role: user.role

      }

    });

  }

  catch (err) {

    console.log(err);

    res.status(500).json({

      error: err.message

    });

  }

});


module.exports = router;