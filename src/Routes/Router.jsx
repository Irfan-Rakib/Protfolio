import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root";
import Home from "../Pages/Home/Home";
import About from "../Pages/About/About";
import Projects from "../Pages/Projects";
import ProjectDetail from "../Pages/ProjectDetail";
import Education from "../Pages/Education";
import Contact from "../Pages/Contact";
import Error404 from "../Pages/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Error404 />,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "projects", Component: Projects },
      { path: "projects/:id", Component: ProjectDetail },
      { path: "education", Component: Education },
      { path: "contact", Component: Contact },
    ],
  },
]);
