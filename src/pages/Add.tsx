import React, { useState } from "react";
import { Container, Row, Col, Form, Button,} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

type FormData = {
  studentName: string;
  course: string;
  yearLevel: string;
  email: string;
  status: string;
};

 function Add() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState<FormData>({
      studentName: "",
      course: "",
      yearLevel: "",
      email: "",
      status: "",
    });

  const [loading, setLoading] =
    useState(false);

  const [statusMessage, setStatusMessage] =
    useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const validate = () => {

    if (
      !formData.studentName ||
      !formData.course ||
      !formData.yearLevel ||
      !formData.email ||
      !formData.status
    ) {

      return "Please fill in all fields.";

    }

    const emailPattern = /\S+@\S+\.\S+/;

    if (!emailPattern.test(formData.email)) {

      return "Invalid email format.";

    }

    return "";

  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    const error = validate();

    if (error) {

      setStatusMessage(error);
      return;

    }

    setLoading(true);
    setStatusMessage("");

    try {

      const res = await fetch(
  "http://localhost:5000/students",
  {
    method: "POST",
    headers: {
      "Content-Type":
        "application/json",
    },
    body: JSON.stringify({
      studentName:
        formData.studentName,
      course: formData.course,
      yearLevel:
        formData.yearLevel,
      email: formData.email,
      status: formData.status,
    }),
  }
);

      if (!res.ok) {
  throw new Error(
    `HTTP Error: ${res.status}`
  );
}

const data = await res.json();

      console.log(
        "MONGODB RESPONSE:",
        data
      );

      setStatusMessage(
        "Student added successfully!"
      );

      setFormData({
        studentName: "",
        course: "",
        yearLevel: "",
        email: "",
        status: "",
      });

      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (error: any) {

      console.error(
        "SERVER ERROR:",
        error
      );

      setStatusMessage(
        "Failed to add student."
      );

    }

    setLoading(false);

  };

  return (

    <Container className="py-5">

      <Row className="align-items-center">

        <Col md={5}
          className="mb-4 mb-md-0">

          <h1>Add Student</h1>

          <p>
            Fill in the student details.
          </p>

        </Col>

        <Col md={7}>

          <form onSubmit={handleSubmit}>

            <Form.Group className="mb-3">

              <Form.Label>
                Student Name
              </Form.Label>

              <Form.Control
                type="text"
                name="studentName"
                placeholder="Student Name"
                value={formData.studentName}
                onChange={handleChange}
              />

            </Form.Group>

            <Form.Group className="mb-3">

              <Form.Label>
                Course
              </Form.Label>

              <Form.Control
                type="text"
                name="course"
                placeholder="Course"
                value={formData.course}
                onChange={handleChange}
              />

            </Form.Group>

            <Form.Group className="mb-3">

              <Form.Label>
                Year Level
              </Form.Label>

              <Form.Control
                type="text"
                name="yearLevel"
                placeholder="Year Level"
                value={formData.yearLevel}
                onChange={handleChange}
              />

            </Form.Group>

            <Form.Group className="mb-3">

              <Form.Label>
                Email
              </Form.Label>

              <Form.Control
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />

            </Form.Group>

            <Form.Group className="mb-3">

              <Form.Label>
                Status
              </Form.Label>

              <Form.Control
                type="text"
                name="status"
                placeholder="Status"
                value={formData.status}
                onChange={handleChange}
              />

            </Form.Group>

            <Button
              type="submit"
              variant="outline-info"
              disabled={loading}
              className="w-100"
            >

              {loading
                ? "Adding..."
                : "Add Student"}

            </Button>

          </form>

          <p className="mt-3">
            {statusMessage}
          </p>

        </Col>

      </Row>

    </Container>

  );

};

export default Add;