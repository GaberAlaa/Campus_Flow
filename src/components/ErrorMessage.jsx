// Red message box for errors
export default function ErrorMessage({message}) {
  return (
    <div className="alert alert-danger" role="alert">
      {message}
    </div>
  );
}
