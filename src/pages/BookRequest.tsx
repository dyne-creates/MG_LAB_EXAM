import { useState } from "react";
import { Container, Row, Col, Card, Button, ListGroup, Form } from 'react-bootstrap'

interface FeedbackData {
    studentName: string;
    studentID: string;
    bookTitle: string;
    author: string;
    reasonForRequest: string;
}

export default function BookRequestForm() {
    const [studentName, setStudentName] = useState<string>("");
    const [studentID, setStudentID] = useState<string>("");
    const [bookTitle, setBookTitle] = useState<string>("");
    const [author, setAuthor] = useState<string>("");
    const [reasonForRequest, setReasonForRequest] = useState<string>("");
    const [submittedData, setSubmittedData] = useState<FeedbackData | null>(null);


    // Controlled Submit
    const handleControlledSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const data: FeedbackData = {
            studentName,
            studentID,
            bookTitle,
            author,
            reasonForRequest
        };

        setSubmittedData(data);
        setStudentName("");
        setStudentID("");
        setBookTitle("");
        setAuthor("");
        setReasonForRequest("");
    };

    return (
        <Container className="my-5">
            <Row className="mb-5 text-center">
                <Col>
                    <h1 className="fw-bold" style={{}}>University Library</h1>
                    <p className="lead">
                        Book Request Form
                    </p>
                    <hr className="w-25 mx-auto" style={{ opacity: '0.5' }} />
                </Col>
            </Row>

            <Row className="g-5 p-3 mb-5 bg-white rounded shadow-lg">
                <Col lg={7}>
                    <Card className="shadow-sm border-0 p-4">
                        <h4 className="mb-4">Controlled Form</h4>
                        <Form onSubmit={handleControlledSubmit}>
                            <Row>
                                <Col md={6}>
                                    <Form.Group className="mb-3" controlId="formStudentName">
                                        <Form.Label>Student Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="studentName"
                                            value={studentName}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                                setStudentName(e.target.value)
                                            }
                                            required
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group className="mb-3" controlId="formStudentID">
                                        <Form.Label>Student ID</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="studentID"
                                            value={studentID}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                                setStudentID(e.target.value)
                                            }
                                            required
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group className="mb-3" controlId="formBookTitle">
                                        <Form.Label>Book Title</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="bookTitle"
                                            value={bookTitle}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                                setBookTitle(e.target.value)
                                            }
                                            required
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group className="mb-3" controlId="formAuthor">
                                        <Form.Label>Author</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="author"
                                            value={author}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                                setAuthor(e.target.value)
                                            }
                                            required
                                        />
                                    </Form.Group>
                                </Col>

                            </Row>

                            <Form.Group className="mb-3" controlId="formReasonForRequest">
                                <Form.Label>Reason For Request</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    name="reasonForRequest"
                                    rows={5}
                                    value={reasonForRequest}
                                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                                        setReasonForRequest(e.target.value)
                                    }
                                    required
                                />
                            </Form.Group>

                            <Button variant="primary" type="submit" className="px-5 py-2">
                                Submit Request
                            </Button>
                        </Form>
                    </Card>
                </Col>

                <Col lg={5}>
                    {submittedData && (
                        <Card className="border-0 shadow-sm mb-4">

                            <h4 className="mb-4">Submitted Info</h4>
                            <ListGroup variant="flush">
                                <ListGroup.Item className="py-3">
                                    <strong>Student Name:</strong> {submittedData.studentName}
                                </ListGroup.Item>
                                <ListGroup.Item className="py-3">
                                    <strong>Student ID:</strong> {submittedData.studentID}
                                </ListGroup.Item>
                                <ListGroup.Item className="py-3">
                                    <strong>Book Title:</strong> {submittedData.bookTitle}
                                </ListGroup.Item>
                                <ListGroup.Item className="py-3">
                                    <strong>Author:</strong> {submittedData.author}
                                </ListGroup.Item>
                                <ListGroup.Item className="py-3">
                                    <strong>Reason for Request:</strong> {submittedData.reasonForRequest}
                                </ListGroup.Item>

                            </ListGroup>
                        </Card>
                    )}
                </Col>
            </Row>
            <br />
            
        </Container>
    );
}