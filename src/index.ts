import express from "express";
import mongoose from "mongoose";
import studentRouter from "./routers/students.js";
import cors from "cors";

const app = express();
const port = 5000;

app.use(
  cors({
    origin: ["http://localhost:5173"],
  }),
);

app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/school")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log(err);
  });

app.use("/students", studentRouter);

app.listen(port, () => {
  console.log(`The server is running on port:${port}`);
});
