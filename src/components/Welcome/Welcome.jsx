import { useState } from "react";
import "./Welcome.css";

import { Alert, Button, Col, Container, Row } from "react-bootstrap";

function Welcome() {
    const [show, setShow] = useState(true);

    return (
        <>
            <Container>
                <Row>
                    <Col>
                        <Alert show={show} className="welcomeAlert mt-5 text-center">
                            <Alert.Heading>
                                {" "}
                                <span className="green">
                                    StoriaLibri
                                </span>
                            </Alert.Heading>
                            <p>
                                La tua storia, il nostro mondo. Esplora la storia attraverso i libri!
                                <br />
                                Dai antichi imperi alle guerre mondiali, trova il libro perfetto per il tuo viaggio nel tempo.
                                <br /> Scopri, leggi e immergiti nella storia.
                            </p>
                            <hr />
                            <div className="d-flex justify-content-end">
                                <Button
                                    onClick={() => setShow(false)}
                                    variant="outline-warning"
                                >
                                    Chiudi
                                </Button>
                            </div>
                        </Alert>

                        {!show && <Button onClick={() => setShow(true)} variant="warning">Mostra Benvenuto</Button>}
                    </Col>
                </Row>

            </Container>
        </>
    );
}

export default Welcome;