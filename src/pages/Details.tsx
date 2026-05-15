import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {Container,Card,Button,} from "react-bootstrap";

export default function Details() {
  const { id } = useParams();

  const [student, setStudent] = useState<any>(null);

  const getStudent = async () => {
  try {
    if (!id) return;

    const response = await fetch(
      `http://localhost:5000/students/${id}`
    );

    if (!response.ok) {
      throw new Error(
        `HTTP Error: ${response.status}`
      );
    }

    const data = await response.json();

    setStudent(data);
  } catch (error) {
    console.error(
      "DETAIL FETCH ERROR:",
      error
    );
  }
};

useEffect(() => {
  if (id) {
    getStudent();
  }
}, [id]);

  return (
    <Container className="mt-5">
      <Card>
        <Card.Body>
  {student && (
    <>
      <Card.Title>
        {student.studentName}
      </Card.Title>

      <Card.Text>
        Course: {student.course}
      </Card.Text>

      <Card.Text>
        Year Level: {student.yearLevel}
      </Card.Text>

      <Card.Text>
        Email: {student.email}
      </Card.Text>

      <Card.Text>
        Status: {student.status}
      </Card.Text>
    </>
  )}

  <Link to="/">
    <Button>Back</Button>
  </Link>
</Card.Body>
      </Card>
    </Container>
  );
}