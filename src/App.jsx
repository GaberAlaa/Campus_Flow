import {Route, Routes} from "react-router";
import DashBoard from "./Pages/DashBoard";
import Layout from "./layouts/Layout";
import NotFound from "./Pages/NotFound";
import CourseDetailsPage from "./Pages/CourseDetailsPage";
import TaskDetailsPage from "./Pages/TaskDetailsPage";
function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<DashBoard />} />
          <Route path="courses" element={<p>Courses (coming soon)</p>} />
          <Route path="courses/:courseId" element={<CourseDetailsPage />} />
          <Route path="tasks" element={<p>Tasks (coming soon)</p>} />
          <Route path="tasks/:taskId" element={<TaskDetailsPage />} />
          <Route path="profile" element={<p>Profile (coming soon)</p>} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
