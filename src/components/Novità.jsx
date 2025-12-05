import { Row, Col } from "react-bootstrap";

function Novita() {
  return (
    <section className="mt-4">
      <h2 className="h4 mb-3">Novità</h2>

      <Row className="gy-4">
        <Col xs={12} md={6}>
          <p className="text-secondary small mb-1">NUOVA STAZIONE RADIO</p>

          <p className="mb-2 fw-semibold">Rilassati, al resto pensiamo noi.</p>

          <img
            src="/assets/images/1a.png"
            alt="Novità 1"
            className="img-fluid rounded"
          />
        </Col>

        <Col xs={12} md={6}>
          <p className="text-secondary small mb-1">NUOVA STAZIONE RADIO</p>

          <p className="mb-2 fw-semibold">Musica latina selezionata per te.</p>

          <img
            src="/assets/images/1b.png"
            alt="Novità 2"
            className="img-fluid rounded"
          />
        </Col>
      </Row>
    </section>
  );
}

export default Novita;
