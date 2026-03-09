import { useEffect, useState } from "react";
import { useParams } from "react-router";
import books from "../../data/history.json";
import CommentArea from "../../components/CommentArea/CommentArea.jsx";
import { Card, Col, Container, Row } from "react-bootstrap";
import "./BookDetail.css"

function BookDetail() {
    const { asin } = useParams();
    const [book, setBook] = useState();

    useEffect(() => {
        const selectedBook = books.find((book) => {
            return asin === book.asin;
        });
        setBook(selectedBook);
        console.log(selectedBook);
    }, [asin]);

    return (
        <>
            {book && (
                <Container>
                    <div className="book-detail-header">
                        <h1 className="book-title">{book.title}</h1>
                        <p className="book-price">{book.price}€</p>
                    </div>
                    <Card>
                        <Row>
                            <Col sm={12} className="text-center">
                                <Card.Img
                                    variant="top"
                                    src={book.img}
                                    className="BookCover" />
                            </Col>

                            <CommentArea asin={book.asin} />

                        </Row>
                    </Card>
                </Container>
            )}
        </>
    );
}

export default BookDetail;