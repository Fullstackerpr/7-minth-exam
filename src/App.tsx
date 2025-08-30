import { memo } from "react";
import { useRoutes } from "react-router-dom";
import Dashboard from "./pages/dashboard";
import Statistic from "./pages/statistic";
import Students from "./pages/students";
import CreateStudent from "./pages/create-student";
import Boys from "./pages/students/boys/page";
import Girls from "./pages/students/girl/page";
import StudentViewPage from "./pages/students/view";

const App = () => {
  return useRoutes([
    {
      path: "/",
      element: <Dashboard />,
      children: [
        { index: true, element: <Statistic /> },
        { path: "/students", element: <Students /> },
        { path: "/students/boys", element: <Boys /> },
        { path: "/students/girls", element: <Girls /> },
        { path: "/students/:id", element: <StudentViewPage /> },
        { path: "/create-student", element: <CreateStudent /> },
      ],
    },
  ]);
};

export default memo(App);
