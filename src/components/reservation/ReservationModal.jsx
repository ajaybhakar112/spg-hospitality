import ReservationForm from "./ReservationForm";

export default function ReservationModal({ dialogRef, brandId, branchId }) {
  return (
    <dialog ref={dialogRef} className="modal">
      <button className="close" onClick={() => dialogRef.current.close()} aria-label="Close">✕</button>
      <h2>Reserve a Table</h2>
      <ReservationForm brandId={brandId} branchId={branchId} />
    </dialog>
  );
}