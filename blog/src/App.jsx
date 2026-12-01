import { BrowserRouter, Routes, Route } from "react-router-dom";

import Homepage from "./pages/Homepage";
import DetailsPage from "./pages/DetailsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/blog/:id" element={<DetailsPage />} />
      </Routes>
    </BrowserRouter>
  );
}