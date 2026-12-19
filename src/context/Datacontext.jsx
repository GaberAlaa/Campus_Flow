// Loads courses, tasks and profile once and shares them with every page.
// The local copy is updated only after the server confirms each change.
import {createContext, useContext, useEffect, useState} from "react";
import * as coursesApi from "../api/courses";
import * as tasksApi from "../api/tasks";
import * as profileApi from "../api/profile";

const DataContext = createContext();

export function DataProvider({children}) {
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Initial load
  useEffect(() => {
    Promise.all([coursesApi.getCourses(), tasksApi.getTasks(), profileApi.getProfile()])
      .then(([c, t, p]) => {
        setCourses(c);
        setTasks(t);
        setProfile(p);
      })
      .catch(() => setError("Could not load data. Is the API running?"))
      .finally(() => setLoading(false));
  }, []);

  // Courses
  async function createCourse(course) {
    const saved = await coursesApi.addCourse(course);
    setCourses((prev) => [...prev, saved]);
    return saved;
  }

  async function editCourse(id, course) {
    const saved = await coursesApi.updateCourse(id, course);
    setCourses((prev) => prev.map((c) => (c.id === id ? saved : c)));
    return saved;
  }

  async function removeCourse(id) {
    await coursesApi.deleteCourse(id);
    setCourses((prev) => prev.filter((c) => c.id !== id));
    // json-server also deletes the course's tasks, so mirror that here
    setTasks((prev) => prev.filter((t) => t.courseId !== id));
  }

  // Tasks
  async function createTask(task) {
    const saved = await tasksApi.addTask(task);
    setTasks((prev) => [...prev, saved]);
    return saved;
  }

  async function editTask(id, changes) {
    const saved = await tasksApi.updateTask(id, changes);
    setTasks((prev) => prev.map((t) => (t.id === id ? saved : t)));
    return saved;
  }

  async function removeTask(id) {
    await tasksApi.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  // Profile
  async function saveProfile(changes) {
    const saved = await profileApi.updateProfile(changes);
    setProfile(saved);
    return saved;
  }

  const value = {
    courses,
    tasks,
    profile,
    loading,
    error,
    createCourse,
    editCourse,
    removeCourse,
    createTask,
    editTask,
    removeTask,
    saveProfile,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export const useData = () => useContext(DataContext);
