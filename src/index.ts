import express from "express";
import mongoose from "mongoose";
import { studentModel } from "./models/student.js";

const app = express();
const port = 5000;

mongoose
  .connect("mongodb://localhost:27017/school")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log(err);
  });

app.get("/students", async (req, res) => {
  const students = await studentModel.find();
  res.status(200).send(students);
});

app.listen(port, () => {
  console.log(`The server is running on port:${port}`);
});
