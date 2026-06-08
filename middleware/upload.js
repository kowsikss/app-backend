const multer =
  require("multer");

const path =
  require("path");

const fs =
  require("fs");


// =========================
// CREATE UPLOADS FOLDER
// =========================

const uploadDir =
  path.join(
    __dirname,
    "../uploads"
  );


if (!fs.existsSync(uploadDir)) {

  fs.mkdirSync(uploadDir, {

    recursive: true

  });

}


// =========================
// STORAGE
// =========================

const storage =
  multer.diskStorage({

    destination:
      function (
        req,
        file,
        cb
      ) {

        cb(null, uploadDir);

      },

    filename:
      function (
        req,
        file,
        cb
      ) {

        const unique =
          Date.now() +
          "-" +
          file.originalname;

        cb(null, unique);

      }

  });


// =========================
// FILE FILTER
// =========================

const fileFilter =
  (req, file, cb) => {

    if (

      file.mimetype.startsWith(
        "image/"
      )

    ) {

      cb(null, true);

    }

    else {

      cb(

        new Error(
          "Only Images Allowed"
        ),

        false

      );

    }

  };


// =========================
// MULTER
// =========================

const upload =
  multer({

    storage,

    fileFilter,

    limits: {

      fileSize:
        10 * 1024 * 1024

    }

  });


module.exports =
  upload;