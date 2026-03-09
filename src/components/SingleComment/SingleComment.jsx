import { ListGroup } from "react-bootstrap"


function SingleComment({ comment }) {
    return (
        <>
            <ListGroup.Item data-testid="singleComment">
                {comment.comment} {comment.rate}
            </ListGroup.Item>
        </>
    )
}

export default SingleComment