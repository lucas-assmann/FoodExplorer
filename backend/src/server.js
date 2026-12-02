const env = require("./configs/env");
const fs = require("fs");

const express = require('express');
const app = express();
const cors = require("cors");
require("express-async-errors");

const multer = require("multer");
const { UPLOADS_FOLDER, MAX_FILE_SIZE_MB } = require("./configs/upload");

const AppError = require("./utils/AppError");
const routes = require("./routes");

app.use(cors({
  origin: env.CORS_ORIGINS,
  credentials: true
}));

app.use(express.json({ limit: '5mb' }));

app.use(routes);

app.use('/files', express.static(UPLOADS_FOLDER));

app.use((error, request, response, next) => {
  // Se a requisição falhou depois do upload, a imagem enviada não serve para nada.
  if (request.file?.path) {
    fs.unlink(request.file.path, () => {});
  }

  if (error instanceof multer.MulterError) {
    const message = error.code === "LIMIT_FILE_SIZE"
      ? `A imagem deve ter no máximo ${MAX_FILE_SIZE_MB} MB.`
      : "Upload inválido.";

    return response.status(400).json({
      status: "error",
      message
    });
  }

  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      status: "error",
      message: error.message
    });
  }

  console.error(error);

  return response.status(500).json({
    status: "error",
    message: "Internal server error",
  });
});

app.listen(env.PORT, () => console.log(`Server is running on Port ${env.PORT}`));
