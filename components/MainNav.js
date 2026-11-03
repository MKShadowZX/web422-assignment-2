
import { Nav, Navbar } from "react-bootstrap";
import Link from "next/link";

export default function MainNav() {
  return (
    <>
      <Navbar
        bg="dark"
        variant="dark"
        className="fixed-top"
        expand="lg"
      >
        <Navbar.Brand as={Link} href="/">
          Merik Salvadore-Ally
        </Navbar.Brand>

        <Nav className="me-auto">
          <Nav.Link as={Link} href="/about">
            About
          </Nav.Link>

          <Nav.Link as={Link} href="/favourites">
            Favourites
          </Nav.Link>
        </Nav>
      </Navbar>

      <br />
      <br />
    </>
  );
}
