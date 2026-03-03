const express = require("express");

const app = express();

//? Whatever request comes,
//? Always respond SAME or give SAME response
// app.use((req, res) => {
//   res.send("Hello");
// });

app.use("/home", (req, res) => {
  res.send("Welcome to HOME...");
});

app.use("/ok", (req, res) => {
  res.send("It's Okkkkkkkkk");
});

app.listen(5555, () => {
  console.log(`Server is running at 5555...`);
});
