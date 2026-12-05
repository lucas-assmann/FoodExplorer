const env = require("./configs/env");
const app = require("./app");

app.listen(env.PORT, () => console.log(`Server is running on Port ${env.PORT}`));
