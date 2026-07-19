const multer = require("multer");
const path = require("path");

const uploadsDir = "uploads";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null,  uploadsDir);
  },
  filename: function (req, file, cb) {
    // Create unique filename: fieldname-timestamp-randomnumber.extension
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);//not neccessary random number
    cb(
      null,
      file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname),
    );
  },
});

const fileFilter = (req, file, cb) => {
  const mimeType = file.mimetype.split("/")[0];

  if (mimeType === "image") {
    return cb(null, true);
  } else {
    cb(Error("Only image files are allowed!"), false);
  }
};

// Multer upload configuration
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB file size limit
    files: 1, // Maximum 1 file at once
  },
});

// Error handling middleware for multer
const handleMulterError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    // Multer-specific errors
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "File size too large. Maximum size is 1MB",
      });
    }
    if (err.code === "LIMIT_FILE_COUNT") {
      return res.status(400).json({
        success: false,
        message: "Too many files. Maximum is 1 file",
      });
    }
    if (err.code === "LIMIT_UNEXPECTED_FILE") {
      return res.status(400).json({
        success: false,
        message: "Unexpected field in form data",
      });
    }
  }

  if (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  next();
};

module.exports = upload;
module.exports.handleMulterError = handleMulterError;
