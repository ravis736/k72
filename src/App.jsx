import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home } from "./pages/Home";
import { Projects } from "./pages/Projects";
import { Agence } from "./pages/Agence";
import { Stairs } from "./components/common/Stairs";
import { AppLayout } from "./components/layout/AppLayout";
import { NavContext } from "./components/context/NavContext";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <NavContext>
          <AppLayout />
        </NavContext>
      ),
      children: [
        {
          path: "/",
          element: (
            <Stairs>
              <Home />
            </Stairs>
          ),
        },
        {
          path: "/Projects",
          element: (
            <Stairs>
              <Projects />
            </Stairs>
          ),
        },
        {
          path: "/Agence",
          element: (
            <Stairs>
              <Agence />
            </Stairs>
          ),
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
