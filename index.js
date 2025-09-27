const express = require("express");
const bodyParser = require("body-parser");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
app.use(bodyParser.json());


app.use("/students", studentRoutes);

app.get("/", (req, res) => {
  res.send("Student API is running...");
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
