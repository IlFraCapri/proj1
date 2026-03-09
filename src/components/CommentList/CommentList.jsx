import "./CommentList.css";

import { Accordion } from "react-bootstrap";

function CommentList({ comments, onDelete, onEdit }) {
    if (comments.length === 0) {
        return <p className="text-muted small ps-2">No reviews yet</p>;
    }

    return (
        <Accordion defaultActiveKey="0" className="comment-accordion">
            {comments.map((comment, index) => (
                <Accordion.Item eventKey={index.toString()} key={comment._id} className="comment-item">
                    <Accordion.Header>
                        <div className="accordion-header-content">
                            <span className="author">{comment.author}</span>
                            <span className="rating">{comment.rate} ★</span>
                        </div>
                    </Accordion.Header>
                    <Accordion.Body>
                        <div className="comment-content">
                            <p className="text">{comment.comment}</p>
                            <small className="date">{new Date(comment.createdAt).toLocaleDateString()}</small>
                            <div className="actions">
                                {onEdit && (
                                    <button
                                        className="btn btn-sm btn-outline-primary me-2"
                                        onClick={() => onEdit(comment)}
                                    >
                                        Edit
                                    </button>
                                )}
                                {onDelete && (
                                    <button
                                        data-testid="delete-btn"
                                        className="btn btn-sm btn-outline-danger delete-btn"
                                        onClick={() => onDelete(comment._id)}
                                    >
                                        Delete
                                    </button>
                                )}
                            </div>
                        </div>
                    </Accordion.Body>
                </Accordion.Item>
            ))}
        </Accordion>
    );
}

export default CommentList;