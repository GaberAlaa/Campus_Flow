import { useState } from "react";
import { useData } from "../context/Datacontext.jsx";
import { filterTasks } from "../utils/filterTasks";
import TaskForm from "../components/TaskForm";
import TaskFilters from "../components/TaskFilters";
import TaskCard from "../components/TaskCard";
import ConfirmModal from "../components/ConfirmModal";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

const DEFAULT_FILTERS = {
  search: "",
  status: "",
  priority: "",
  courseId: "",
  sortBy: "dueDate-asc",
};

export default function TasksPage() {
  const {
    courses,
    tasks,
    loading,
    error,
    createTask,
    editTask,
    removeTask,
  } = useData();

  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [success, setSuccess] = useState("");
  const [actionError, setActionError] = useState("");

  if (loading) return <Loader message="Loading tasks..." />;
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;

  const visibleTasks = filterTasks(tasks, filters);
  const findCourse = (courseId) => courses.find((c) => c.id === Number(courseId));

  function handleFilterChange(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  function handleAddClick() {
    setSuccess("");
    setActionError("");
    setEditingTask(null);
    setShowForm(true);
  }

  function handleEditClick(task) {
    setSuccess("");
    setActionError("");
    setEditingTask(task);
    setShowForm(true);
  }

  async function handleFormSubmit(data) {
    try {
      setActionError("");
      if (editingTask) {
        await editTask(editingTask.id, data);
        setSuccess("Task updated successfully.");
      } else {
        await createTask(data);
        setSuccess("Task added successfully.");
      }
      setShowForm(false);
      setEditingTask(null);
    } catch {
      setActionError("Failed to save task. Please try again.");
    }
  }

  async function handleStatusChange(id, status) {
    await editTask(id, { status });
  }

  async function handleConfirmDelete() {
    try {
      setActionError("");
      await removeTask(taskToDelete.id);
      setSuccess("Task deleted successfully.");
    } catch {
      setActionError("Failed to delete task. Please try again.");
    } finally {
      setTaskToDelete(null);
    }
  }

  return (
    <div className="pb-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0">Tasks</h1>
        <button
          type="button"
          className="btn btn-primary"
          disabled={courses.length === 0}
          onClick={handleAddClick}
        >
          + Add Task
        </button>
      </div>

      {courses.length === 0 && (
        <div className="alert alert-info">
          Add a course first before creating tasks.
        </div>
      )}

      {success && (
        <div className="alert alert-success" role="status">
          {success}
        </div>
      )}
      {actionError && <ErrorMessage message={actionError} />}

      {showForm && (
        <TaskForm
          key={editingTask ? editingTask.id : "new"}
          initialData={editingTask}
          courses={courses}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingTask(null);
          }}
        />
      )}

      <TaskFilters
        filters={filters}
        courses={courses}
        onChange={handleFilterChange}
        onClear={() => setFilters(DEFAULT_FILTERS)}
      />

      {visibleTasks.length === 0 ? (
        <div className="border rounded p-4 text-center text-body-secondary">
          {tasks.length === 0
            ? 'No tasks yet. Click "+ Add Task" to get started.'
            : "No tasks match your current filters."}
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {visibleTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              course={findCourse(task.courseId)}
              onStatusChange={handleStatusChange}
              onEdit={handleEditClick}
              onDelete={setTaskToDelete}
            />
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={taskToDelete !== null}
        title="Delete Task"
        message={`Are you sure you want to delete "${taskToDelete?.title}"?`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />
    </div>
  );
}
