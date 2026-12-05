// Início da API no modo de demonstração (npm run start:demo).
// Recria o banco e as fotos e só então sobe o servidor.
const knexfile = require("../../knexfile");
const { resetDemoData } = require("./resetDemoData");

async function startDemo({ knexConfig = knexfile.development } = {}) {
  if (process.env.DEMO_MODE !== "true") {
    throw new Error("start:demo só roda com DEMO_MODE=true: ele apaga o banco e as fotos enviadas.");
  }

  await resetDemoData({ knexConfig });
  require("../server");
}

if (require.main === module) {
  startDemo().catch(error => {
    console.error(error.message);
    process.exit(1);
  });
}

module.exports = { startDemo };
