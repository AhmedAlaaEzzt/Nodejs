import express from "express";
import mongoose from "mongoose";

const app = express();
const port = 5000;

mongoose
  .connect("mongodb://localhost:27017/students")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log(err);
  });

app.get("/students", (req, res) => {
  const students = [
    {
      fullName: "Ahmed Alaa",
      age: 1,
      email: "ahmed@gmail.com",
      enrolledClass: "React",
    },
    {
      fullName: "Mohamed Fouad",
      age: 2,
      email: "fouad@gmail.com",
      enrolledClass: "Angular",
    },
  ];
  res.status(200).send(students);
});

app.listen(port, () => {
  console.log(`The server is running on port:${port}`);
});
