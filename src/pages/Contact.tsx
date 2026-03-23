import { Container, Row, Col, Card, ListGroup } from 'react-bootstrap'

export default function Contact(){


  return (
    <Container className="my-5">
      <Row className="mb-4">
        <Col>
          <h1 className="fw-bold text-primary">Contact Us</h1>
          <p className="lead text-muted">Have questions? Reach us through our contact details below.</p>
          <hr />
        </Col>
      </Row>

      <Row className="g-5">

        <Col lg={8}>
          <h4 className="mb-4">Contact Info</h4>
          <Card className="border-0 shadow-sm mb-4">
            <ListGroup variant="flush">
              <ListGroup.Item className="py-3">
                <strong className="d-block text-primary">Location</strong>
                Empire Building, 3st Floor, Udiao, Rosario, La Union
              </ListGroup.Item>
              <ListGroup.Item className="py-3">
                <strong className="d-block text-primary">Email</strong>
                studentportal@university.edu.ph
              </ListGroup.Item>
              <ListGroup.Item className="py-3">
                <strong className="d-block text-primary">Phone</strong>
                +63 1122112453
              </ListGroup.Item>
            </ListGroup>
          </Card>

          <Card className="bg-light border-0 p-3 text-center">
            <h5 className="text-secondary">Working Hours</h5>
            <p className="mb-1 text-black">Monday - Saturday</p>
            <p className="fw-bold text-black">7:30 AM - 4:30 PM</p>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}