import { Container } from "react-bootstrap";

function Footer() {
  return (
    <footer className="border-top border-secondary mt-4">
      <Container className="py-3 small text-secondary">
        <div className="d-flex flex-column flex-md-row align-items-md-center gap-2 mb-2">
          <span>Italia</span>

          <span
            className="d-none d-md-inline"
            style={{
              borderLeft: "1px solid #6c757d", // grigio chiaro
              height: "14px",
              margin: "0 8px",
            }}
          ></span>

          <span>English (UK)</span>
        </div>

        <div className="mb-2">
          © {new Date().getFullYear()} Apple Inc. Tutti i diritti riservati.
        </div>

        <div className="d-flex flex-column flex-md-row align-items-md-center flex-wrap gap-2">
          <span>Norme sulla privacy</span>

          <span
            className="d-none d-md-inline"
            style={{
              borderLeft: "1px solid #6c757d",
              height: "14px",
              margin: "0 8px",
            }}
          ></span>

          <span>Condizioni d'uso</span>

          <span
            className="d-none d-md-inline"
            style={{
              borderLeft: "1px solid #6c757d",
              height: "14px",
              margin: "0 8px",
            }}
          ></span>

          <span>Note legali</span>

          <span
            className="d-none d-md-inline"
            style={{
              borderLeft: "1px solid #6c757d",
              height: "14px",
              margin: "0 8px",
            }}
          ></span>

          <span>Supporto</span>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
