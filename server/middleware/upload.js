const multer = require('multer');
const path = require('path');
const fs = require('fs');

const folder = path.join(__dirname, '..', 'uploads');
fs.mkdirSync(folder, { recursive: true });

const extensions = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' };

module.exports = multer({
  storage: multer.diskStorage({
    destination: folder,
    filename: (req, file, cb) => cb(null, Date.now() + extensions[file.mimetype]),
  }),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    if (extensions[file.mimetype]) return cb(null, true);
    const error = new Error('Only JPG, PNG or WEBP images are allowed');
    error.status = 400;
    cb(error);
  },
});
