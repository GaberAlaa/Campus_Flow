import {Route, Routes} from "react-router";
import DashBoard from "./Pages/DashBoard";
import CoursesPage from "./Pages/CoursesPage";
import CourseDetailsPage from "./Pages/CourseDetailsPage";
import TasksPage from "./Pages/TasksPage";
import TaskDetailsPage from "./Pages/TaskDetailsPage";
import ProfilePage from "./Pages/ProfilePage";
import Layout from "./layouts/Layout";
import NotFound from "./Pages/NotFound";
function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<DashBoard />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="courses/:courseId" element={<CourseDetailsPage />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="tasks/:taskId" element={<TaskDetailsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
