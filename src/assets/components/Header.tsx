import { Container, Nav, Navbar, NavLink } from "react-bootstrap";
import { Link } from "react-router";

const Header = () => {
    return (
        <header className="sticky-top">
        <Navbar bg="dark" data-bs-theme="dark">
        <Container>
           
          <Navbar.Brand as={Link} to='/'>SpaceFlight News</Navbar.Brand>
          
          <Nav className="ms-auto">
            
            <Nav.Link as={NavLink} to='/notizie'>Notizie</Nav.Link>
            
            <Nav.Link as={NavLink} to='/salvate'>Salvate (0)</Nav.Link>
            
          </Nav>
        </Container>
      </Navbar>
      </header>
    )
}
export default Header;