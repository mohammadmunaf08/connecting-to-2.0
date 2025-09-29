require("dotenv").config();

const mongoose = require("mongoose");
const express = require("express");

const app = express();
app.use(express.json());

mongoose.
  connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true

  })

  .then(() => {
    console.log(`Connected to mongoDb`)
  })
  .catch((err) => {
    console.log(`Error connecting to MongoDB: ${err}`);
  });

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});


