import { Navbar, Container } from "react-bootstrap";

function Topbar() {
  return (
    <Navbar
      bg="dark"
      variant="dark"
      className="py-2 border-bottom border-secondary"
    >
      <Container
        fluid
        className="d-flex align-items-center justify-content-between"
      >
        <button
          type="button"
          className="btn btn-link text-light p-0 d-flex flex-column justify-content-center"
          aria-label="Menu"
        >
          <span
            className="bg-light mb-1"
            style={{ width: 18, height: 2, borderRadius: 999 }}
          />
          <span
            className="bg-light mb-1"
            style={{ width: 18, height: 2, borderRadius: 999 }}
          />
          <span
            className="bg-light"
            style={{ width: 18, height: 2, borderRadius: 999 }}
          />
        </button>

        <a
          href="#"
          className="d-flex align-items-center justify-content-center"
        >
          <img
            src="/assets/logos/music.svg"
            alt="Logo"
            className="d-inline-block align-middle"
          />
        </a>

        <a href="#" className="text-danger fw-semibold text-decoration-none">
          Accedi
        </a>
      </Container>
    </Navbar>
  );
}

export default Topbar;
