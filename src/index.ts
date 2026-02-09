import express from "express";

const app = express();
const port = 5000;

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
