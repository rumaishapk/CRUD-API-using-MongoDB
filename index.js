import express from "express";
import mongoose from "mongoose";

import productRoute from "./routes/product.route.js";

const app = express();

app.use(express.json());

app.use("/api/products", productRoute);

app.get("/", (req, res) => {
  res.send("hello from node api server updated");
});

mongoose
  .connect(
    "mongodb+srv://rumaishapk:rumi257480@nodeapi.ju5tqrt.mongodb.net/?appName=nodeApi",
  )
  .then(() => {
    console.log("connected to database");
  })
  .catch(() => {
    console.log("connection failed!");
  });

app.listen(3000, () => {
  console.log(" Server is running on port 3000");
});
