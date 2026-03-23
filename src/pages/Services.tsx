import { Container, Row, Col, Card } from 'react-bootstrap'

export default function Services() {
    const services = [
        {
            title: "Univesity Information",
            description: "Accesing university information and services..",
            color: "primary"
        },
        {
            title: "Book Request Form",
            description: "Requesting a book request form.",
            color: "success"
        },
        {
            title: "Event Feedback Form",
            description: "Expressing event feedbacks",
            color: "info"
        }
    ];

    return (
        <Container className="my-5">
            <Row className="mb-5 text-center">
                <Col>
                    <h1 className="display-4 fw-bold">Programs & Services</h1>
                    <p className="lead text-muted">Excellence in technological education at University of Udiao.</p>
                </Col>
            </Row>

            <Row className="g-4 mt-2">
                {services.map((service, index) => (
                    <Col lg={4} key={index}>
                        <Card className="h-100 border-0 shadow">
                            <Card.Header className={`bg-${service.color} text-white fw-bold py-3`}>
                                {service.title}
                            </Card.Header>
                            <Card.Body>
                                <Card.Text className="text-secondary mb-4">
                                    {service.description}
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    )
}