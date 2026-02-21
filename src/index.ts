import express from "express";
import mongoose from "mongoose";
import { studentModel } from "./models/student.js";

const app = express();
const port = 5000;

app.use(express.json());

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

app.get("/students/:id", async (req, res) => {
  const id = req.params.id;
  const student = await studentModel.findById(id);
  if (!student) {
    res.status(404);
  }
  res.send(student);
});

app.post("/students", async (req, res) => {
  const data = req.body;
  const newStudent = await studentModel.create(data);
  res.status(201).send(newStudent);
});

app.put("/students/:id", async (req, res) => {
  const id = req.params.id;
  const data = req.body;
  const student = await studentModel.findByIdAndUpdate(id, data, {
    returnDocument: "after",
  });

  if (!student) {
    return res.status(404).send("Student not found");
  }

  res.send(student);
});

app.delete("/students/:id", async (req, res) => {
  const id = req.params.id;
  const student = await studentModel.findByIdAndDelete(id);

  if (!student) {
    return res.status(404).send("Student not found");
  }

  res.send("Student deleted successfully");
});

app.listen(port, () => {
  console.log(`The server is running on port:${port}`);
});
