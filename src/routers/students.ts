import { Router } from "express";
import { studentModel } from "../models/student.js";

const router = Router();

router.get("/", async (req, res) => {
  const students = await studentModel.find();
  res.status(200).send(students);
});

router.get("/:id", async (req, res) => {
  const id = req.params.id;
  const student = await studentModel.findById(id);
  if (!student) {
    return res.status(404).send("Student not found");
  }
  res.send(student);
});

router.post("/", async (req, res) => {
  const data = req.body;
  const newStudent = await studentModel.create(data);
  res.status(201).send(newStudent);
});

router.put("/:id", async (req, res) => {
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

router.delete("/:id", async (req, res) => {
  const id = req.params.id;
  const student = await studentModel.findByIdAndDelete(id);

  if (!student) {
    return res.status(404).send("Student not found");
  }

  res.send("Student deleted successfully");
});

export default router;
