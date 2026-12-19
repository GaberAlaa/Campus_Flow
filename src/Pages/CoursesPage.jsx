import { useState } from "react";
import { useData } from "../context/Datacontext.jsx";
import CourseCard from "../components/CourseCard";
import CourseForm from "../components/CourseForm";
import ConfirmModal from "../components/ConfirmModal";
import "./CoursesPage.css";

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

  if (loading) return <p>Loading courses...</p>;
  if (error) return <p>{error}</p>;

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
    <div className="courses-page">
      <div className="courses-header">
        <h2>Courses</h2>
        <button type="button" onClick={handleAddClick}>
          + Add Course
        </button>
      </div>

      {success && <p className="feedback-success">{success}</p>}
      {actionError && <p className="feedback-error">{actionError}</p>}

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
        <p>No courses yet. Click "+ Add Course" to get started.</p>
      ) : (
        <div className="courses-grid">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              taskCount={getTaskCount(course.id)}
              onEdit={handleEditClick}
              onDelete={setCourseToDelete}
            />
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
