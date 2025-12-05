import { Container, Button } from "react-bootstrap";

function Player() {
  return (
    <>
      <div className="d-none d-md-flex bg-dark border-bottom border-secondary">
        <Container
          fluid
          className="py-2 d-flex justify-content-center align-items-center gap-4"
        >
          <Button
            variant="light"
            className="border-0 d-flex align-items-center justify-content-center"
            style={{ width: 36, height: 36 }}
          >
            <i className="bi bi-skip-backward-fill fs-4"></i>
          </Button>

          <Button
            variant="light"
            className="border-0 d-flex align-items-center justify-content-center"
            style={{ width: 44, height: 44 }}
          >
            <i className="bi bi-play-fill fs-3"></i>
          </Button>

          <Button
            variant="light"
            className="border-0 d-flex align-items-center justify-content-center"
            style={{ width: 36, height: 36 }}
          >
            <i className="bi bi-skip-forward-fill fs-4"></i>
          </Button>
        </Container>
      </div>

      <div className="d-md-none fixed-bottom">
        <Container fluid className="px-3 pb-3">
          <div className="bg-dark border border-secondary rounded-pill d-flex align-items-center justify-content-between px-3 py-2">
            <Button
              variant="light"
              className="rounded-circle border-0 d-flex align-items-center justify-content-center me-2"
              style={{ width: 32, height: 32 }}
            >
              <i class="bi bi-music-note-beamed"></i>
            </Button>

            <div className="flex-grow-1 px-3 small text-center">
              <div className="text-truncate">Brano in riproduzione</div>
              <div className="text-secondary text-truncate">Artista</div>
            </div>

            <Button
              variant="light"
              className="rounded-circle border-0 d-flex align-items-center justify-content-center me-2"
              style={{ width: 32, height: 32 }}
            >
              <i className="bi bi-play-fill fs-5"></i>
            </Button>

            <Button
              variant="light"
              className="rounded-circle border-0 d-flex align-items-center justify-content-center"
              style={{ width: 32, height: 32 }}
            >
              <i className="bi bi-skip-forward-fill fs-5"></i>
            </Button>
          </div>
        </Container>
      </div>
    </>
  );
}

export default Player;
