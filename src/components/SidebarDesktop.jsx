// src/components/SidebarDesktop.jsx
import { Form, Nav } from "react-bootstrap";

function SidebarDesktop() {
  return (
    <aside
      className="d-none d-md-flex flex-column bg-dark border-end border-secondary"
      style={{ width: 260, minHeight: "100vh", position: "sticky", top: 0 }}
    >
      <div className="p-3 d-flex flex-column gap-4 w-100">
        <div className="text-center">
          <img
            src="/assets/logos/music.svg"
            alt="Logo sidebar"
            className="img-fluid"
            style={{ maxWidth: 120 }}
          />
        </div>

        <Form>
          <Form.Control
            type="search"
            placeholder="Cerca"
            className="bg-secondary border-0 text-light"
          />
        </Form>

        <Nav className="flex-column mt-3">
          <Nav.Link
            href="#"
            className="text-light d-flex align-items-center gap-2"
          >
            <i className="bi bi-house-door-fill "></i>
            <span>Home</span>
          </Nav.Link>

          <Nav.Link
            href="#"
            className="text-light d-flex align-items-center gap-2"
          >
            <i className="bi bi-stars"></i>
            <span>Novità</span>
          </Nav.Link>

          <Nav.Link
            href="#"
            className="text-light d-flex align-items-center gap-2"
          >
            <i className="bi bi-broadcast-pin"></i>
            <span>Radio</span>
          </Nav.Link>
        </Nav>
      </div>
    </aside>
  );
}

export default SidebarDesktop;
