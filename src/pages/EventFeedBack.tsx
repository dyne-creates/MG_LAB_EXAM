import { useState, useRef } from "react";
import {  Row, Col, Card, Button, Form } from 'react-bootstrap'
interface FeedbackData {
    studentName: string;
    email: string;
    feedback: string;
}
export default function EventFeedBack() {
    const [studentName, setStudentName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [feedback, setFeedback] = useState<string>("");
    const [submittedData, setSubmittedData] = useState<FeedbackData | null>(null);
    const studentNameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const feedbackRef = useRef<HTMLTextAreaElement>(null); 

    const handleUncontrolledSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (
            studentNameRef.current &&
            emailRef.current &&
            feedbackRef.current 
        ) {
            const data: FeedbackData = {
                studentName: studentNameRef.current.value,
                email: emailRef.current.value,
                feedback: feedbackRef.current.value
            };

            console.log("Uncontrolled Form Data:", data);
            alert("Submitted! Check console for the feedback");

            studentNameRef.current.value = "";
            emailRef.current.value = "";
            feedbackRef.current.value = "";
        }
    };
    return (
        <>
            <Row className="g-5 p-3 mb-5 bg-white rounded shadow-lg mx-auto">
                <Col lg={7} className="mx-auto">
                    <Card className="shadow-sm border-0 p-4">
                        <h4 className="mb-4">Event Feedback Form</h4>
                        <p>"We'd like your feedback on our university's events."</p>
                        <Form onSubmit={handleUncontrolledSubmit}>
                            <Row>
                                <Col md={6}>
                                    <Form.Group className="mb-3" controlId="formStudentName">
                                        <Form.Label>Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="studentName"
                                            ref={studentNameRef}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                                setStudentName(e.target.value)
                                            }
                                            required
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group className="mb-3" controlId="formStudentID">
                                        <Form.Label>Email</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="studentID"
                                            ref={emailRef}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                                setEmail(e.target.value)
                                            }
                                            required
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Form.Group className="mb-3" controlId="formReasonForRequest">
                                <Form.Label>Enter your feedback:</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    name="reasonForRequest"
                                    rows={5}
                                    ref={feedbackRef}
                                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                                        setFeedback(e.target.value)
                                    }
                                    required
                                />
                            </Form.Group>

                            <Button variant="success" type="submit" className="px-5 py-2">
                                Submit Feedback
                            </Button>
                        </Form>
                    </Card>
                </Col>
            </Row>
        </>
    )
}