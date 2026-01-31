import React from 'react';
import { Container, Navbar, Nav, Button } from 'react-bootstrap';
import { Outlet, Link } from 'react-router-dom';

const UserLayout = () => {
  return (
    <div className="user-layout">
      <Navbar bg="light" expand="lg" className="shadow-sm">
        <Container>
          <Navbar.Brand as={Link} to="/" className="fw-bold text-primary">
            Mzuzu Estate
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="user-navbar" />
          <Navbar.Collapse id="user-navbar">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/properties">Properties</Nav.Link>
              <Nav.Link as={Link} to="/about">About Us</Nav.Link>
              <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
            </Nav>
            <Nav>
              <Button as={Link} to="/admin/login" variant="outline-primary">
                Admin Login
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <main>
        <Outlet />
      </main>

      <footer className="bg-dark text-white py-4 mt-5">
        <Container>
          <div className="row">
            <div className="col-md-4">
              <h5>Mzuzu Estate</h5>
              <p>Your trusted real estate partner in Mzuzu</p>
            </div>
            <div className="col-md-4">
              <h5>Contact Info</h5>
              <p>Email: info@mzuzuestate.com</p>
              <p>Phone: +265 123 456 789</p>
            </div>
            <div className="col-md-4">
              <h5>Location</h5>
              <p>Mzuzu City Center</p>
              <p>Malawi</p>
            </div>
          </div>
          <hr className="bg-white" />
          <div className="text-center">
            <small>&copy; {new Date().getFullYear()} Mzuzu Estate. All rights reserved.</small>
          </div>
        </Container>
      </footer>
    </div>
  );
};

export default UserLayout;