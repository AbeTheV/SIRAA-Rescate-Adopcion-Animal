
require("dotenv").config();

const app = require("./app");
const db = require("./config/database");

const PORT = process.env.PORT || 3000;

app.listen(PORT, "127.0.0.1", () => {
    console.log("=================================");
    console.log("   SERVIDOR SIRAA INICIADO");
    console.log("=================================");
    console.log(`Puerto: ${PORT}`);
    console.log(`URL: http://localhost:${PORT}`);
    console.log(`API: http://localhost:${PORT}/api/rescates`);
    console.log("Base de datos: SQLite");
    console.log("=================================");
});
