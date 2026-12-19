import { useEffect, useRef, useState } from "react";

export default function CourseForm({ initialData, onSubmit, onCancel }) {
  const [name, setName] = useState(initialData?.name || "");
  const [code, setCode] = useState(initialData?.code || "");
  const [instructor, setInstructor] = useState(initialData?.instructor || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [error, setError] = useState("");

  const nameInputRef = useRef(null);

  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim() || !code.trim() || !instructor.trim()) {
      setError("Please fill in course name, code, and instructor.");
      return;
    }

    setError("");
    onSubmit({
      name: name.trim(),
      code: code.trim(),
      instructor: instructor.trim(),
      description: description.trim(),
    });
  }

  return (
    <form className="card shadow-sm mb-4" onSubmit={handleSubmit}>
      <div className="card-body">
        <h3 className="h5 card-title mb-3">
          {initialData ? "Edit Course" : "Add Course"}
        </h3>

        {error && (
          <div className="alert alert-danger py-2" role="alert">
            {error}
          </div>
        )}

        <div className="row g-3">
          <div className="col-md-6">
            <label htmlFor="course-name" className="form-label">
              Course Name
            </label>
            <input
              id="course-name"
              ref={nameInputRef}
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <label htmlFor="course-code" className="form-label">
              Course Code
            </label>
            <input
              id="course-code"
              type="text"
              className="form-control"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <label htmlFor="course-instructor" className="form-label">
              Instructor
            </label>
            <input
              id="course-instructor"
              type="text"
              className="form-control"
              value={instructor}
              onChange={(e) => setInstructor(e.target.value)}
            />
          </div>

          <div className="col-12">
            <label htmlFor="course-description" className="form-label">
              Description
            </label>
            <textarea
              id="course-description"
              className="form-control"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <div className="d-flex gap-2 mt-3">
          <button type="submit" className="btn btn-primary">
            {initialData ? "Save Changes" : "Add Course"}
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
