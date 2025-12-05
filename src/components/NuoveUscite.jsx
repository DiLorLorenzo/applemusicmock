import { useEffect, useState } from "react";
import { Row, Spinner } from "react-bootstrap";

const ARTISTS = [
  "Massive Attack",
  "Dinamarca",
  "Queen",
  "Vasco Rossi",
  "3Phaz",
  "Rosalia",
];

function NuoveUscite() {
  const [tracks, setTracks] = useState([]);
  const [itemsPerRow, setItemsPerRow] = useState(3);
  const [visibleCount, setVisibleCount] = useState(6);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 992) {
        setItemsPerRow(5);
        setVisibleCount(10);
      } else {
        setItemsPerRow(3);
        setVisibleCount(6);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const fetchArtists = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const results = [];

        for (const artist of ARTISTS) {
          const url = `https://striveschool-api.herokuapp.com/api/deezer/search?q=${encodeURIComponent(
            artist
          )}`;

          const resp = await fetch(url);
          if (!resp.ok) throw new Error("Errore nel caricamento dei brani.");

          const json = await resp.json();

          if (json.data) {
            results.push(...json.data.slice(0, 5));
          }
        }

        const uniqueTracks = Array.from(
          new Map(results.map((t) => [t.id, t])).values()
        );

        setTracks(uniqueTracks);
      } catch (err) {
        console.error(err);
        setError(err.message || "Si è verificato un errore.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchArtists();
  }, []);

  const shownTracks = tracks.slice(0, visibleCount);
  const cardWidth = `${100 / itemsPerRow}%`;

  return (
    <section className="mt-4">
      <h2 className="h5 mb-3">Nuove uscite</h2>

      {isLoading && (
        <div className="d-flex align-items-center gap-2 small mb-2">
          <Spinner animation="border" size="sm" />
          <span>Caricamento...</span>
        </div>
      )}

      {error && <div className="text-danger small mb-2">{error}</div>}

      <Row className="g-3">
        {shownTracks.map((track) => (
          <div
            key={track.id}
            className="d-flex flex-column"
            style={{
              flex: `0 0 ${cardWidth}`,
              maxWidth: cardWidth,
            }}
          >
            <div
              className="rounded mb-2"
              style={{
                position: "relative",
                paddingTop: "100%",
                overflow: "hidden",
              }}
            >
              <img
                src={
                  track.album?.cover_xl ||
                  track.album?.cover_big ||
                  track.album?.cover_medium ||
                  track.album?.cover
                }
                alt={track.title}
                className="rounded"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>

            <div className="small">
              <div className="fw-semibold text-truncate">{track.title}</div>
              <div className="text-secondary text-truncate">
                {track.artist?.name}
              </div>
            </div>
          </div>
        ))}
      </Row>
    </section>
  );
}

export default NuoveUscite;
