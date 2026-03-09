import "./MyNav.css";
import books from "../../data/history.json";
import {
    Container,
    Button,
    Form,
    Navbar,
    Nav,
    Row,
    Col,
} from "react-bootstrap";

import NavDropdown from "react-bootstrap/NavDropdown";

function MyNav({ setFilteredBooks, themeToggle }) {

    const filter = (event) => {
        const bookArray = books.filter((book) =>
            book.title
                .toLowerCase()
                .includes(event.target.value.toLowerCase().trim()),
        );
        setFilteredBooks(bookArray);
    };

    return (
        <Navbar expand="lg" className="Mynav bg-dark text-light rounded-4 m-3">
            <Container fluid className="navbar-container">
                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse
                    id="navbarScroll"
                    className="navbar-collapse-centered"
                >
                    <div className="navbar-content">
                        <Nav className="nav-section">
                            <Nav.Link href="#home" className="nav-link-spaced">Home</Nav.Link>
                            <Nav.Link href="#about" className="nav-link-spaced">About</Nav.Link>
                            <NavDropdown title={<span className="text-light">Epoche</span>} id="epoch-dropdown" className="epoch-dropdown nav-link-spaced">
                                <NavDropdown.Item href="#antica">Antica</NavDropdown.Item>
                                <NavDropdown.Item href="#medievale">Medievale</NavDropdown.Item>
                                <NavDropdown.Item href="#moderna">Moderna</NavDropdown.Item>
                                <NavDropdown.Item href="#contemporanea">Contemporanea</NavDropdown.Item>
                            </NavDropdown>
                        </Nav>

                        <Navbar.Brand href="/" className="brand-centered">
                            <h4>📜 StoriaLibri</h4>
                        </Navbar.Brand>

                        <Form className="search-section-centered">
                            <Form.Control
                                placeholder="Cerca libri di storia..."
                                onChange={filter}
                                className="searchInput"
                            />
                            <Button className="navBtn" variant="outline-warning">
                                Cerca
                            </Button>
                        </Form>
                        <div className="theme-toggle-section">
                            {themeToggle}
                        </div>
                    </div>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default MyNav;