export default function FilterButtons({ setFilter }) {
  return (
    <div className="d-flex gap-2 mb-4 justify-content-center">
      <button className="btn btn-outline-primary" onClick={() => setFilter("all")}>
        All
      </button>

      <button className="btn btn-outline-success" onClick={() => setFilter("completed")}>
        Completed
      </button>

      <button className="btn btn-outline-danger" onClick={() => setFilter("not-completed")}>
        Not Completed
      </button>
    </div>
  );
}
