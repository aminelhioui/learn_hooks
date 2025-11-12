import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Button from "react-bootstrap/Button";

// SiteNavbar fournit un en-tête fixe et clair pour naviguer dans l'application.
export default function SiteNavbar({ onAddClick }) {
  return (
    <Navbar expand="lg" className="navbar-custom" sticky="top">
      <Container className="d-flex align-items-center">
        <Navbar.Brand href="#top" className="fw-bold text-white">
          Cinéma Club
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarNav" />
        <Navbar.Collapse id="navbarNav">
          <Nav className="ms-auto align-items-lg-center gap-lg-2">
            <Nav.Link href="#filters" className="text-white-50">Filtres</Nav.Link>
            <Nav.Link href="#movies" className="text-white-50">Catalogue</Nav.Link>
            <Button
              variant="primary"
              size="sm"
              className="ms-lg-3 mt-3 mt-lg-0"
              onClick={() => onAddClick?.()}
            >
              Ajouter un film
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
