// Roda antes de cada arquivo de teste, antes de qualquer require do app.
// Os valores daqui valem mesmo sem o .env (o dotenv não sobrescreve variáveis já definidas).
const fs = require("fs");
const os = require("os");
const path = require("path");

process.env.AUTH_SECRET = "segredo-dos-testes-com-mais-de-32-caracteres";

// Cada arquivo de teste usa uma pasta temporária própria, fora do projeto.
const tmpFolder = fs.mkdtempSync(path.join(os.tmpdir(), "foodexplorer-test-"));
fs.mkdirSync(path.join(tmpFolder, "uploads"));
process.env.TMP_FOLDER = tmpFolder;
