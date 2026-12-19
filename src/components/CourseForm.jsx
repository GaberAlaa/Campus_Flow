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
    <form className="course-form" onSubmit={handleSubmit}>
      <h3>{initialData ? "Edit Course" : "Add Course"}</h3>

      {error && <p className="form-error">{error}</p>}

      <label>
        Course Name
        <input
          ref={nameInputRef}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label>
        Course Code
        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
      </label>

      <label>
        Instructor
        <input
          type="text"
          value={instructor}
          onChange={(e) => setInstructor(e.target.value)}
        />
      </label>

      <label>
        Description
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>

      <div className="form-actions">
        <button type="submit">
          {initialData ? "Save Changes" : "Add Course"}
        </button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
