import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {Container,Table,Button,} from "react-bootstrap";

export default function Home() {
  const [students, setStudents] = useState<any[]>([]);

  const getStudents = async () => {
    const response = await fetch(
      "http://localhost:5000/students"
    );

    const data = await response.json();
    setStudents(data);
  };

  const deleteStudent = async (id: string) => {
    await fetch(`http://localhost:5000/students/${id}`, {
      method: "DELETE",
    });

    getStudents();
  };

  useEffect(() => {
    getStudents();
  }, []);

  return (
    <Container className="mt-5">
      <h1 className="mb-4">
        Student Management System
      </h1>

      <Link to="/add">
        <Button className="mb-3">
          Add Student
        </Button>
      </Link>

      <Table bordered>
        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.studentName}</td>
              <td>{student.course}</td>
              <td>{student.status}</td>

              <td>
                <Link to={`/student/${student._id}`}>
                  <Button variant="info" className="me-2">
                    View
                  </Button>
                </Link>

                <Link to={`/edit/${student._id}`}>
                  <Button variant="warning" className="me-2">
                    Edit
                  </Button>
                </Link>

                <Button
                  variant="danger"
                  onClick={() =>
                    deleteStudent(student._id)
                  }
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}