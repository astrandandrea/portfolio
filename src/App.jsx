import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Project from "./pages/Project";
import "./styles/global.css";

export default function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/project/:id"
            element={<Project />}
          />
        </Routes>
      </main>

      <Footer />

    </BrowserRouter>
  );
}
