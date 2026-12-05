import {Routes, Route } from 'react-router';
import { Homepage } from "./pages/Homepage";
import { Dashboard } from "./pages/Dashboard";
import {PdfPage} from "./pages/pdfpage";

export function App() {
  return(
    <Routes>
      <Route index element={<Homepage/>}></Route>
      <Route path = "/dashboard" element={<Dashboard/>} />
      <Route path="/pdf" element={<PdfPage />} />
    </Routes>
  )  
}