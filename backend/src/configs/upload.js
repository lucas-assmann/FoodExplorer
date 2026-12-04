const path = require("path");
const multer = require("multer");
const crypto = require("crypto");
const AppError = require("../utils/AppError");

// TMP_FOLDER no ambiente permite aos testes usar uma pasta descartável.
const TMP_FOLDER = process.env.TMP_FOLDER
  ? path.resolve(process.env.TMP_FOLDER)
  : path.resolve(__dirname, "..", "..", "tmp");
const UPLOADS_FOLDER = path.resolve(TMP_FOLDER, "uploads");

const MAX_FILE_SIZE_MB = 2;

// Tipos aceitos e a extensão usada no nome do arquivo salvo.
const ALLOWED_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

const MULTER = {
  storage: multer.diskStorage({
    destination: TMP_FOLDER,
    filename(request, file, callback) {
      const fileHash = crypto.randomBytes(10).toString("hex");
      const extension = ALLOWED_TYPES[file.mimetype];

      return callback(null, `${fileHash}.${extension}`);
    }
  }),
  fileFilter(request, file, callback) {
    if (!ALLOWED_TYPES[file.mimetype]) {
      return callback(new AppError("Envie uma imagem JPG, PNG ou WEBP.", 400));
    }

    return callback(null, true);
  },
  limits: {
    fileSize: MAX_FILE_SIZE_MB * 1024 * 1024,
    files: 1,
  },
};

module.exports = {
  TMP_FOLDER,
  UPLOADS_FOLDER,
  MAX_FILE_SIZE_MB,
  MULTER,
}
