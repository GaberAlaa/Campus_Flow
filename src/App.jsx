import {Route, Routes} from "react-router";
import DashBoard from "./Pages/DashBoard";
import ProfilePage from "./Pages/ProfilePage";
import Layout from "./layouts/Layout";
import NotFound from "./Pages/NotFound";
function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<DashBoard />} />
          <Route path="courses" element={<p>Courses (coming soon)</p>} />
          <Route path="tasks" element={<p>Tasks (coming soon)</p>} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
