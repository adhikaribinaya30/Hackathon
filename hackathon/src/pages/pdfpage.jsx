import { Sidebar } from "../components/Sidebar";
import { Pdfviewer } from "../components/pdf-viewer";
import "./pdfpage.css";

export function PdfPage() {
  return (
    <div className="pdf-main">
      <Sidebar />
      <div className="pdf-files-area">
        <Pdfviewer />
      </div>
    </div>
  );
}