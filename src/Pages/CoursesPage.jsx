import { useState } from "react";
import { useData } from "../context/Datacontext";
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
    addCourse,
    updateCourse,
    deleteCourse,
  } = useData();

  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseToDelete, setCourseToDelete] = useState(null);

  if (loading) return <p>Loading courses...</p>;
  if (error) return <p>{error}</p>;

  function getTaskCount(courseId) {
    return tasks.filter((t) => Number(t.courseId) === Number(courseId)).length;
  }

  function handleAddClick() {
    setEditingCourse(null);
    setShowForm(true);
  }

  function handleEditClick(course) {
    setEditingCourse(course);
    setShowForm(true);
  }

  async function handleFormSubmit(data) {
    if (editingCourse) {
      await updateCourse(editingCourse.id, data);
    } else {
      await addCourse(data);
    }
    setShowForm(false);
    setEditingCourse(null);
  }

  async function handleConfirmDelete() {
    await deleteCourse(courseToDelete.id);
    setCourseToDelete(null);
  }

  return (
    <div className="courses-page">
      <div className="courses-header">
        <h2>Courses</h2>
        <button type="button" onClick={handleAddClick}>
          + Add Course
        </button>
      </div>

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
