import { type FC } from "react";
import "./App.css";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  Link,
  Outlet,
  RouterProvider,
} from "react-router-dom";
import About from "./components/About";
import Error404 from "./components/Error404";
import Home from "./components/Home";
import Contacts from "./components/Contacts";
import Contact from "./components/Contact";
import Pokemons from "./components/Pokemon";
import { dataLoader } from "./components/Pokemon";
const Root = () => (
  <>
    <ul className="menu">
      <li>
        <Link to="/">Home</Link>
      </li>
      <li>
        <Link to="/about">About</Link>
      </li>
      <li>
        <Link to="/contacts">Contacts</Link>
      </li>
      <li>
        <Link to="/contact">Contact</Link>
      </li>
      <li>
        <Link to="/pokemons">Pokemons</Link>
      </li>
    </ul>
    <div style={{ minHeight: "100vh" }}>
      <Outlet />
    </div>
  </>
);
const App: FC = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Root />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/contacts/:contactId" element={<Contacts />} />
        <Route
          path="/pokemons"
          element={<Pokemons />}
          loader={dataLoader}
          id="pokemon"
        />
        <Route path="*" element={<Error404 />} />
      </Route>,
    ),
  );
  return (
    <div className="App">
      <RouterProvider router={router} />
    </div>
  );
};

export default App;
