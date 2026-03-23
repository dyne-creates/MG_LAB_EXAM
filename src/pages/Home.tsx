import { Container, Row, Col } from 'react-bootstrap'

export default function Home() {

    return (
        <div id="home-page">
            <header id='home-header'>
                <Container>
                    <Row>
                        <Col lg={7}>
                            <h1 className="display-5 fw-bold mb-3">University Student Portal</h1>
                            <p className="fs-4 mb-0">
                                "Explore our site menu to find campus information, request library books, and share feedback on events."
                            </p>
                        </Col>
                    </Row>
                </Container>
            </header>

            <section className="py-5 text-center">
                <Container>
                    <div className="p-5 rounded-5 shadow-sm" style={{ color: 'black' }}>
                        <h2 className="fw-bold mb-3">Building your Identity</h2>
                        <p className="mb-0 text-black-50">University — Student Portal</p>
                    </div>
                </Container>
            </section>

        </div>
    )
}