import { useEffect, useState } from "react";
import {useNavigate,useParams, } from "react-router-dom";
import {Container,Form,Button,} from "react-bootstrap";

export default function Edit() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    studentName: "",
    course: "",
    yearLevel: "",
    email: "",
    status: "",
  });

  const getStudent = async () => {

  try {
    if (!id) {
      console.log("No ID found");
      return;
    }

    const response = await fetch(
      `http://localhost:5000/students/${id}`
    );

    if (!response.ok) {
      throw new Error(
        `HTTP Error: ${response.status}`
      );
    }

    const data = await response.json();

    setFormData({
      studentName:
        data.studentName || "",
      course: data.course || "",
      yearLevel:
        data.yearLevel || "",
      email: data.email || "",
      status: data.status || "",
    });
  } catch (error) {
    console.error(
      "EDIT FETCH ERROR:",
      error
    );
  }
};

useEffect(() => {
  if (id) {
    getStudent();
  }
}, [id]);

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await fetch(
      `http://localhost:5000/students/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );

    navigate("/");
  };

  return (
    <Container className="mt-5">
      <h1 className="mb-4">Edit Student</h1>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Control
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Control
            type="text"
            name="course"
            value={formData.course}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Control
            type="text"
            name="yearLevel"
            value={formData.yearLevel}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Control
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Control
            type="text"
            name="status"
            value={formData.status}
            onChange={handleChange}
          />
        </Form.Group>

        <Button type="submit">
          Update Student
        </Button>
      </Form>
    </Container>
  );
}