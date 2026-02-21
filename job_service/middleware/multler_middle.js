const multer = require("multer");
const path = require("path");

// where and in which folder you want to upload the folder
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../assets/resumes"));
  },
  filename: (req, file, cb) => {        // unique name for each file so that even after giving the same name the file is not overridden
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9) + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

// Multer instance
const upload = multer({storage,limits: { fileSize: 5 * 1024 * 1024 },fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed"));
    }
  },
});

//✅ Error-handling middleware for Multer
const multerErrorHandler = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    // File size error
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        error: true,
        message: "File size must be 5 MB",
      });
    }
  }

  // File type error
  if (err) {
    return res.status(400).json({
      error: true,
      message: err.message,
    });
  }

  next();
};

module.exports = {
  upload,
  multerErrorHandler,
};









