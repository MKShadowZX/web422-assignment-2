
import { useState, useEffect } from "react";
import { Nav, Navbar, NavDropdown } from "react-bootstrap";
import Link from "next/link";
import { useRouter } from "next/router";

import { readToken, removeToken } from "@/lib/authenticate";

export default function MainNav() {
  const router = useRouter();
  const [token, setToken] = useState(null);

  useEffect(() => {
    setToken(readToken());
  }, [router.pathname]);

  function logout() {
    removeToken();
    setToken(null);
    router.push("/login");
  }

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

          {token ? (
            <NavDropdown title={token.userName} id="user-dropdown">
              <NavDropdown.Item as={Link} href="/favourites">
                Favourites
              </NavDropdown.Item>

              <NavDropdown.Divider />

              <NavDropdown.Item onClick={logout}>
                Logout
              </NavDropdown.Item>
            </NavDropdown>
          ) : (
            <>
              <Nav.Link as={Link} href="/login">
                Login
              </Nav.Link>

              <Nav.Link as={Link} href="/register">
                Register
              </Nav.Link>
            </>
          )}
        </Nav>
      </Navbar>

      <br />
      <br />
    </>
  );
}
