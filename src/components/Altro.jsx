import { Row, Col, Stack, Button } from "react-bootstrap";

const exploreOptions = [
  "Esplora per genere",
  "Decenni",
  "Attività e stati d'animo",
  "Worldwide",
  "Classifiche",
  "Audio spaziale",
  "Video musicali",
  "Nuovi artisti",
  "Hit del passato",
];

const splitIntoGroups = (list) => {
  const result = [];
  for (let i = 0; i < list.length; i += 3) {
    result.push(list.slice(i, i + 3));
  }
  return result;
};

function Altro() {
  const groupedOptions = splitIntoGroups(exploreOptions);

  return (
    <section className="mt-4">
      <h2 className="h5 mb-3">Altro da esplorare</h2>

      <Row className="g-3">
        {groupedOptions.map((group, index) => (
          <Col key={index} xs={12} md={4}>
            <Stack gap={3}>
              {group.map((item) => (
                <Button
                  key={item}
                  variant="dark"
                  className="d-flex justify-content-between align-items-center border border-secondary text-start py-3 fs-5 px-3"
                >
                  <span className="text-danger">{item}</span>
                  <span className="text-secondary fs-4">&gt;</span>
                </Button>
              ))}
            </Stack>
          </Col>
        ))}
      </Row>
    </section>
  );
}

export default Altro;
