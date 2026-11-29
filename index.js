const path = require("path");
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Pages and styles live in the public folder (home page, product list)
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
  console.log("TaraBili at http://localhost:" + PORT);
});
