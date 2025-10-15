const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.status(200).send("Welcome to Node + Docker");
});

app.listen(PORT, (error) => {
  if (error) console.error("Error starting server: ", error);
});
