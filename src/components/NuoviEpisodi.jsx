import { useEffect, useState } from "react";
import { Row } from "react-bootstrap";

const episodes = [
  {
    id: 1,
    title: "Prólogo con Abuelo",
    subtitle: "Nuovo episodio",
    image: "/assets/images/2a.png",
  },
  {
    id: 2,
    title: "The Wanderer",
    subtitle: "Nuovo episodio",
    image: "/assets/images/2b.png",
  },
  {
    id: 3,
    title: "Michael & Friends",
    subtitle: "Nuovo episodio",
    image: "/assets/images/2c.png",
  },
  {
    id: 4,
    title: "Late Night Vibes",
    subtitle: "Nuovo episodio",
    image: "/assets/images/2d.png",
  },
  {
    id: 5,
    title: "Morning Energy",
    subtitle: "Nuovo episodio",
    image: "/assets/images/2e.png",
  },
  {
    id: 6,
    title: "Jazz Corner",
    subtitle: "Nuovo episodio",
    image: "/assets/images/2f.png",
  },
];

function NuoviEpisodi() {
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 992) {
        setItemsPerView(5);
      } else {
        setItemsPerView(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cardWidth = `${100 / itemsPerView}%`;

  return (
    <section className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h2 className="h5 mb-0">Nuovi episodi radio</h2>
      </div>

      <Row className="flex-nowrap overflow-auto">
        {episodes.map((ep) => (
          <div
            key={ep.id}
            className="flex-shrink-0 pe-3"
            style={{ width: cardWidth }}
          >
            <div
              className="rounded mb-2"
              style={{ position: "relative", paddingTop: "100%" }}
            >
              <img
                src={ep.image}
                alt={ep.title}
                className="rounded"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>

            <div className="small">
              <div className="fw-semibold text-truncate">{ep.title}</div>
              <div className="text-secondary text-truncate">{ep.subtitle}</div>
            </div>
          </div>
        ))}
      </Row>
    </section>
  );
}

export default NuoviEpisodi;
