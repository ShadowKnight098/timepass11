import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../src/pages/home";
import Tasks from "../src/pages/task";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tasks" element={<Tasks />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;