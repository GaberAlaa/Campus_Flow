import { createContext, useContext, useEffect, useState } from "react";
import * as coursesApi from "../api/courses";
import { getTasks } from "../api/tasks";

const DataContext = createContext();

export function DataProvider({ children }) {
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([coursesApi.getCourses(), getTasks()])
      .then(([coursesData, tasksData]) => {
        setCourses(coursesData);
        setTasks(tasksData);
      })
      .catch(() => {
        setError("Failed to load data.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  async function addCourse(course) {
    const newCourse = await coursesApi.addCourse(course);
    setCourses((prev) => [...prev, newCourse]);
    return newCourse;
  }

  async function updateCourse(id, changes) {
    const updated = await coursesApi.updateCourse(id, changes);
    setCourses((prev) =>
      prev.map((c) => (c.id === updated.id ? updated : c))
    );
    return updated;
  }

  async function deleteCourse(id) {
    await coursesApi.deleteCourse(id);
    setCourses((prev) => prev.filter((c) => Number(c.id) !== Number(id)));
    // json-server 0.17 also deletes this course's tasks
    setTasks((prev) => prev.filter((t) => Number(t.courseId) !== Number(id)));
  }

  return (
    <DataContext.Provider
      value={{
        courses,
        tasks,
        loading,
        error,
        addCourse,
        updateCourse,
        deleteCourse,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  return useContext(DataContext);
}
