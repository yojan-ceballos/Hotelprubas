import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

// Crear __dirname manualmente (porque en ES Modules no existe por defecto)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get("/", (req, res) => {
    res.sendFile("./public/templates/home.html", {
        root: __dirname,
    });
});

app.use((req, res) => {
  res.status(404).sendFile('./static/templates/error404.html', {
    root: __dirname,
  });
});

app.listen(3000, () => {
    console.log("Server running on port localhost:3000");
});
