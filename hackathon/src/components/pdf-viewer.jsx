import { useSearchParams } from "react-router";
import "./pdf-viewer.css";

export function Pdfviewer() {
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title") || "PDF";
  const file = searchParams.get("file");

  return (
    <section className="pdf-viewer" aria-label={`${title} PDF viewer`}>
      <div className="pdf-viewer-header">
        <h2>{title}</h2>
        
      </div>
      {file ? (
        <embed
          className="pdf-frame"
          src={file}
          title={`${title} PDF document`}
          type = "application/pdf"
        />
      ) : (
        <p className="pdf-empty">Select a PDF from the sidebar.</p>
      )}
      
    </section>  
    
  );
}