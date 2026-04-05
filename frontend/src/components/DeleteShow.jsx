import { FaTrash } from 'react-icons/fa';
import { useShow } from '../hooks/useShow';
import { toast } from 'react-toastify';

const DeleteShow = ({ showId }) => {
    const { removeShow } = useShow();

    const handleDelete = async () => {
        try {
            await removeShow(showId);
        } catch (error) {
            toast.error('Failed to delete show. Please try again.');
            console.error('Failed to delete show:', error);
        }
    };

    return (
        <button onClick={handleDelete} className="btn btn-danger" aria-label="Delete show" title="Delete show" type="button">
            <FaTrash />
        </button>
    );
};

export default DeleteShow;