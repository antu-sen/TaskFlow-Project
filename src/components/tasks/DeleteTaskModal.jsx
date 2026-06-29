import { Trash2 } from "lucide-react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";

const DeleteTaskModal = ({ isOpen, onClose, onConfirm, taskTitle }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Delete Task" size="sm">
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Trash2 size={18} className="text-red-600" />
          </div>
          <div>
            <p className="text-sm text-gray-700">
              Are you sure you want to delete{" "}
              <strong className="text-gray-900">&ldquo;{taskTitle}&rdquo;</strong>?
            </p>
            <p className="text-xs text-gray-500 mt-1">
              This action cannot be undone.
            </p>
          </div>
        </div>
        <div className="flex gap-2 justify-end">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" onClick={onConfirm}>
            Delete Task
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteTaskModal;
