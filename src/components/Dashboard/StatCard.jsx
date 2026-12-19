// A card showing one number with a label
export default function StatCard({title, value}) {
  return (
    <div className="card text-center shadow-sm">
      <div className="card-body">
        <h6 className="card-subtitle text-body-secondary">{title}</h6>
        <p className="display-5 fw-bold mb-0">{value}</p>
      </div>
    </div>
  );
}
