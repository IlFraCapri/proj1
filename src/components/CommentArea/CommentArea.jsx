import { useEffect, useState } from "react";
import AddComment from "../AddComment/AddComment.jsx";
import CommentList from "../CommentList/CommentList.jsx";
import "./CommentArea.css";
import { Container, Spinner } from "react-bootstrap";

function CommentArea({ asin }) {
    const [isLoading, setIsLoading] = useState(true);
    const [isError, setIsError] = useState(false);
    const [comments, setComments] = useState([]);
    const [editingComment, setEditingComment] = useState(null);

    const fetchComments = async () => {
        try {
            setIsLoading(true);
            setIsError(false);
            const response = await fetch(
                `https://striveschool-api.herokuapp.com/api/books/${asin}/comments/`,
                {
                    headers: {
                        Authorization:
                            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWFiNTU2NWMzMTdiYzAwMTU3NjA3ZWYiLCJpYXQiOjE3NzI4MzYxOTcsImV4cCI6MTc3NDA0NTc5N30.3FDcqUJUVz4U2AcwLrjlYvltONjvzRB6pHrsvuNYekc",
                    },
                },
            );

            if (response.ok) {
                const data = await response.json();
                setComments(data);
            } else {
                setIsError(true);
            }
        } catch (error) {
            setIsError(true);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (asin) {
            fetchComments();
        }
    }, [asin]);

    const handleDelete = async (commentId) => {
        try {
            await fetch(
                `https://striveschool-api.herokuapp.com/api/comments/${commentId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization:
                            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWFiNTU2NWMzMTdiYzAwMTU3NjA3ZWYiLCJpYXQiOjE3NzI4MzYxOTcsImV4cCI6MTc3NDA0NTc5N30.3FDcqUJUVz4U2AcwLrjlYvltONjvzRB6pHrsvuNYekc",
                    },
                },
            );
            fetchComments();
        } catch (e) {
            console.error(e);
        }
    };

    const handleEdit = (comment) => {
        setEditingComment(comment);
    };

    const clearEditing = () => setEditingComment(null);

    return (
        <Container className="commentArea">
            {isLoading ? (
                <div className="d-flex justify-content-center">
                    <Spinner animation="border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </Spinner>
                </div>
            ) : isError ? (
                <h1>Errore nel caricamento dati</h1>
            ) : comments.length === 0 ? (
                <h2>Non ci sono risultati</h2>
            ) : (
                <>
                    <AddComment
                        asin={asin}
                        fetchComments={fetchComments}
                        editing={editingComment}
                        clearEditing={clearEditing}
                    />
                    <CommentList
                        comments={comments}
                        onDelete={handleDelete}
                        onEdit={handleEdit}
                    />
                </>
            )}
        </Container>
    );
}

export default CommentArea;