const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const postRoutes = require("./routes/post")
const userRoutes = require("./routes/user");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGODB_STRING);
let db = mongoose.connection;
db.on("error", console.error.bind(console, "can not connect to database"));
db.once("open", () => console.log("Connected to the database"));

app.use("/posts", postRoutes);
app.use("/users", userRoutes);

if (require.main == module) {
  app.listen(process.env.PORT || 4000, () => {
    console.log(`We are running at ${process.env.PORT || 4000}`);
  });
}

module.exports = {app, mongoose}