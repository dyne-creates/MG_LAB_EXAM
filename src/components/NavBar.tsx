import { Link } from "react-router-dom"
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import '../App.css'
export default function NavBar(){
    
  return (
    <Navbar expand="lg" sticky="top" id="navbar">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold text-white">
          University of Udiao | Student Portal
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" className="px-3 text-white">Home</Nav.Link>
            <Nav.Link as={Link} to="/about" className="px-3 text-white">About</Nav.Link>
            <Nav.Link as={Link} to="/services" className="px-3 text-white">Services</Nav.Link>
            <Nav.Link as={Link} to="/contact" className="px-3 text-white">Contact</Nav.Link>
            <Nav.Link as={Link} to="/bookRequest" className="px-3 text-white">Book Request Form</Nav.Link>
            <Nav.Link as={Link} to="/eventFeedback" className="px-3 text-white">Event Feedback Form</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}