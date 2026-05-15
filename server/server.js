// server.js

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(
    "mongodb://20255042_db_user:Oq0F0HCGibGQ8U02@ac-l6r4z7a-shard-00-00.kcnr5t2.mongodb.net:27017,ac-l6r4z7a-shard-00-01.kcnr5t2.mongodb.net:27017,ac-l6r4z7a-shard-00-02.kcnr5t2.mongodb.net:27017/apptech?ssl=true&replicaSet=atlas-14jc52-shard-0&authSource=admin&retryWrites=true&w=majority"
  )
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);
  });

const studentSchema =
  new mongoose.Schema({
    studentName: String,
    course: String,
    yearLevel: String,
    email: String,
    status: String,
  });

const Student = mongoose.model(
  "Student",
  studentSchema
);

// CREATE
app.post("/students", async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const student = await Student.create(req.body);

    console.log("SAVED:", student);

    res.status(201).json(student);
  } catch (err) {
    console.log("ERROR:", err);

    res.status(500).json({
      error: err.message,
    });
  }
});

// READ ALL
app.get(
  "/students",
  async (req, res) => {
    try {
      const students =
        await Student.find();

      res.json(students);
    } catch (err) {
      res.status(500).json({
        error: err.message,
      });
    }
  }
);

// READ ONE
app.get(
  "/students/:id",
  async (req, res) => {
    try {
      const student =
        await Student.findById(
          req.params.id
        );

      res.json(student);
    } catch (err) {
      res.status(500).json({
        error: err.message,
      });
    }
  }
);

// UPDATE
app.put(
  "/students/:id",
  async (req, res) => {
    try {
      const student =
        await Student.findByIdAndUpdate(
          req.params.id,
          req.body,
          {
            new: true,
          }
        );

      res.json(student);
    } catch (err) {
      res.status(500).json({
        error: err.message,
      });
    }
  }
);

// DELETE
app.delete(
  "/students/:id",
  async (req, res) => {
    try {
      await Student.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message:
          "Student Deleted",
      });
    } catch (err) {
      res.status(500).json({
        error: err.message,
      });
    }
  }
);

app.listen(5000, () =>
  console.log(
    "Server running on port 5000"
  )
);