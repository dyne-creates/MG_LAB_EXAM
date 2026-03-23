import { Container, Row, Col,Card } from 'react-bootstrap'

export default function About() {
    return (
        <>
            <section className="py-5">
                <Container>
                    <h2 className="text-center mb-5 fw-bold" >About the Portal</h2>
                    <Row className="g-4">
                        <p className='fs-5'>This portal aims to provide easy access to students need at the university. This portal applies the following for better and responsive web application.</p>
                        <Col md={6} lg={4}>
                            <Card className="h-100 border-0 shadow-sm">
                                <Card.Body className="p-4">
                                    <Card.Title className="fw-bold">Bootstrap</Card.Title>
                                    <Card.Text className="text-muted">
                                        A free, open-source front-end framework that uses pre-written HTML, CSS, and JavaScript to help developers build responsive, mobile-first websites more quickly and easily.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={6} lg={4}>
                            <Card className="h-100 border-0 shadow-sm">
                                <Card.Body className="p-4">
                                    <Card.Title className="fw-bold">React</Card.Title>
                                    <Card.Text className="text-muted">
                                    React is a library. It lets you put components together, but it doesn't prescribe how to do routing and data fetching. To build an entire app with React, we recommend a full-stack React framework like Next.js or React Router.
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={12} lg={4}>
                            <Card className="h-100 border-0 shadow-sm">
                                <Card.Body className="p-4">
                                    <Card.Title className="fw-bold">Typescript</Card.Title>
                                    <Card.Text className="text-muted">
                                    TypeScript is an open-source programming language developed by Microsoft that functions as a strict syntactic superset of JavaScript, adding static typing and other features like classes, modules, and interfaces. 
                                
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </section>

           
        </>
    )
}