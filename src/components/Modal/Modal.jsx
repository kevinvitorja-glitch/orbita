import "./Modal.css";

function Modal({ children, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal-container">

        <button
          className="modal-close"
          type="button"
          onClick={onClose}
        >
          ✕
        </button>

        {children}

      </div>
    </div>
  );
}

export default Modal;