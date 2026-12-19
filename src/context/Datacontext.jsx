// Placeholder shared data: courses and tasks with loading and error values.
// Person E owns this file; keep useData() and changeTaskStatus when replacing it.
import {createContext, useContext, useEffect, useState} from "react";
import {api} from "../api/client";
import {getTasks, updateTask} from "../api/tasks";

const DataContext = createContext(null);

export function DataProvider({children}) {
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.get("/courses").then((r) => r.data), getTasks()])
      .then(([courseList, taskList]) => {
        setCourses(courseList);
        setTasks(taskList);
      })
      .catch(() => setError("Could not load data. Is the API running?"))
      .finally(() => setLoading(false));
  }, []);

  // Update state only after the request succeeds
  async function changeTaskStatus(id, status) {
    const saved = await updateTask(id, {status});
    setTasks((prev) => prev.map((t) => (t.id === id ? saved : t)));
  }

  return <DataContext.Provider value={{courses, tasks, loading, error, changeTaskStatus}}>{children}</DataContext.Provider>;
}

export const useData = () => useContext(DataContext);
