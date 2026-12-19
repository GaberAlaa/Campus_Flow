import { useState } from "react";
import { useData } from "../context/Datacontext.jsx";
import CourseCard from "../components/CourseCard";
import CourseForm from "../components/CourseForm";
import ConfirmModal from "../components/ConfirmModal";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function CoursesPage() {
  const {
    courses,
    tasks,
    loading,
    error,
    createCourse: addCourse,
    editCourse: updateCourse,
    removeCourse: deleteCourse,
  } = useData();

  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseToDelete, setCourseToDelete] = useState(null);
  const [success, setSuccess] = useState("");
  const [actionError, setActionError] = useState("");

  if (loading) return <Loader message="Loading courses..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;

  function getTaskCount(courseId) {
    return tasks.filter((t) => Number(t.courseId) === Number(courseId)).length;
  }

  function handleAddClick() {
    setSuccess("");
    setActionError("");
    setEditingCourse(null);
    setShowForm(true);
  }

  function handleEditClick(course) {
    setSuccess("");
    setActionError("");
    setEditingCourse(course);
    setShowForm(true);
  }

  async function handleFormSubmit(data) {
    try {
      setActionError("");
      if (editingCourse) {
        await updateCourse(editingCourse.id, data);
        setSuccess("Course updated successfully.");
      } else {
        await addCourse(data);
        setSuccess("Course added successfully.");
      }
      setShowForm(false);
      setEditingCourse(null);
    } catch {
      setActionError("Failed to save course. Please try again.");
    }
  }

  async function handleConfirmDelete() {
    try {
      setActionError("");
      await deleteCourse(courseToDelete.id);
      setSuccess("Course deleted successfully.");
    } catch {
      setActionError("Failed to delete course. Please try again.");
    } finally {
      setCourseToDelete(null);
    }
  }

  return (
    <div className="pb-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0">Courses</h1>
        <button type="button" className="btn btn-primary" onClick={handleAddClick}>
          + Add Course
        </button>
      </div>

      {success && (
        <div className="alert alert-success" role="status">
          {success}
        </div>
      )}
      {actionError && <ErrorMessage message={actionError} />}

      {showForm && (
        <CourseForm
          key={editingCourse ? editingCourse.id : "new"}
          initialData={editingCourse}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingCourse(null);
          }}
        />
      )}

      {courses.length === 0 ? (
        <div className="border rounded p-4 text-center text-body-secondary">
          No courses yet. Click &quot;+ Add Course&quot; to get started.
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
          {courses.map((course) => (
            <div className="col" key={course.id}>
              <CourseCard
                course={course}
                taskCount={getTaskCount(course.id)}
                onEdit={handleEditClick}
                onDelete={setCourseToDelete}
              />
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={courseToDelete !== null}
        title="Delete Course"
        message={`Are you sure you want to delete "${courseToDelete?.name}"? All tasks in this course will also be deleted.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={() => setCourseToDelete(null)}
      />
    </div>
  );
}
