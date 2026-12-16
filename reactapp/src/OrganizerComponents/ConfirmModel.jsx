import {Modal,Button} from "react-bootstrap";

export default function ConfirmModel({show,onConfirm,onClose}) {
 return (
<Modal show={show} centered>
<Modal.Body className="text-center">
<h5>Are you sure you want to delete?</h5>
<Button type='submit' variant="danger" onClick={onConfirm} className="me-2">Yes</Button>
<Button variant="secondary" onClick={onClose}>Cancel</Button>
</Modal.Body>
</Modal>
 );
}