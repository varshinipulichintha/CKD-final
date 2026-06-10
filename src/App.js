import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Doctor from "./pages/Doctor";
import Technician from "./pages/Technician";
import Monitoring from "./pages/Monitoring";
import Alert from "./pages/Alert";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctor" element={<Doctor />} />
        <Route path="/technician" element={<Technician />} />
        <Route path="/Monitoring" element={<Monitoring />} />
        <Route path="/alert" element={<Alert />} />
      </Routes>
    </Router>
  );
}

export default App;