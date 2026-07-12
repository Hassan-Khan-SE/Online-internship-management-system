const multer = require('multer');
const path = require('path');
const ErrorResponse = require('../utils/errorResponse');

// Stores uploaded files on disk under /uploads/<type>/ with a unique filename
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = 'misc';
    if (file.fieldname === 'resume') folder = 'resumes';
    else if (file.fieldname === 'avatar') folder = 'avatars';
    else if (file.fieldname === 'logo') folder = 'logos';
    cb(null, path.join(__dirname, '..', 'uploads', folder));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${req.user.id}-${Date.now()}${path.extname(file.originalname)}`;
    cb(null, uniqueSuffix);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.fieldname === 'resume') {
    if (file.mimetype !== 'application/pdf') {
      return cb(new ErrorResponse('Resume must be a PDF file', 400), false);
    }
  } else if (['avatar', 'logo'].includes(file.fieldname)) {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new ErrorResponse('File must be an image', 400), false);
    }
  }
  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: parseInt(process.env.MAX_FILE_UPLOAD) || 5000000 },
});

module.exports = upload;
