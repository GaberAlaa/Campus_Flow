// Spinner shown while data is loading
function Loader({message = "Loading..."}) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5" role="status">
      <div className="spinner-border text-primary" aria-hidden="true"></div>
      <span className="mt-3 text-body-secondary">{message}</span>
    </div>
  );
}

export default Loader;
