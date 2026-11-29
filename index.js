const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("<h1>TaraBili</h1><p>Welcome! Buy what you love and sell what you offer.</p>");
});

app.listen(PORT, () => {
  console.log("TaraBili at http://localhost:" + PORT);
});
