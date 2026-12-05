import { useState } from "react"
import { Link } from 'react-router'
import "./Sidebar.css"
import { subjects as initialData } from "../utils/data.js"


export function Sidebar() {

    const [data, setData] = useState(initialData);
    const [open, setOpen] = useState(null);


    // This one's for updating subjects
    const [isAdding, setIsAdding] = useState(false);
    const [newSubject, setNewSubject] = useState("");

    // This one for pdf states
    const [addingPdfTo, setAddingPdfTo] = useState(null);
    const [pdfTitle, setPdfTitle] = useState("");
    const [pdfFile, setPdfFile] = useState(null);


    function openSubject(name) {

        if (open == name) {
            setOpen(null)
        }

        else {
            setOpen(name)
        }

    }

    function handleAddSubject(e) {
        e.preventDefault();
        const trimmed = newSubject.trim();

        if (!trimmed || data[trimmed]) return;

        const updatedData = {
            ...data,
            [trimmed]: []
        };

        setNewSubject("");
        setIsAdding(false);

        setData(updatedData);
        localStorage.setItem("data", JSON.stringify(updatedData));
    }

    function handleAddPDF(e) {
        e.preventDefault();
        if (!pdfFile || !addingPdfTo || !pdfTitle.trim()) return;

        const subject = addingPdfTo;
        const reader = new FileReader();

        reader.onload = function (event) {
            const textpdf = event.target.result;

            const updatedData = {
                ...data,
                [subject]: [
                    ...(data[subject] || []),
                    { title: pdfTitle.trim(), link: textpdf }
                ]
            };

            localStorage.setItem("data", JSON.stringify(updatedData));
            setPdfFile(null);
            setData(updatedData);
            setPdfTitle("");

            setAddingPdfTo(null);
        };

        reader.readAsDataURL(pdfFile);
    }

    return (

        <div className="sidebar">

            {isAdding && (
                <form className="add-subject" onSubmit={handleAddSubject}>
                    <h2>Add Subject</h2>

                    <input
                        type="text"
                        className="add-subject-input"
                        placeholder="Subject name.."
                        value={newSubject}
                        onChange={(e) => setNewSubject(e.target.value)}
                    />

                    <div className="add-cancel-buttons">
                        <button type="submit" className="add-subject-submit-button">
                            Done
                        </button>

                        <button
                            type="button"
                            className="add-subject-submit-button cancel-button"
                            onClick={() => setIsAdding(false)}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {addingPdfTo && (
                <form className="add-subject" onSubmit={handleAddPDF}>
                    <h2>Add PDF to {addingPdfTo}</h2>

                    <input
                        type="text"
                        className="add-subject-input"
                        placeholder="PDF Title"
                        value={pdfTitle}
                        onChange={(e) => setPdfTitle(e.target.value)}
                    />

                    <input
                        type="file"
                        accept="application/pdf"
                        className="add-subject-input"
                        onChange={(e) => setPdfFile(e.target.files[0])}
                    />

                    <div className="add-cancel-buttons">
                        <button type="submit" className="add-subject-submit-button">
                            Upload
                        </button>

                        <button
                            type="button"
                            className="add-subject-submit-button cancel-button"
                            onClick={() => {
                                setAddingPdfTo(null);
                                setPdfTitle("");
                                setPdfFile(null);
                            }}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            <div className="sidebar-title">
                <h2>
                    <Link to="/" className="sidebar-title-text">
                        Notes
                    </Link>
                </h2>
            </div>

            <div className="sidebar-files">

                <div
                    className="subject-btn"
                    onClick={() => setIsAdding(true)}
                >
                    ⊕ Add Subject
                </div>

                {Object.keys(data).map((sub) => (
                    <div className="subject" key={sub}>

                        <button
                            className="subject-btn"
                            onClick={() => openSubject(sub)}
                        >
                            {sub}

                            <span className={open === sub ? "arrow rotated" : "arrow"}>
                                ▼
                            </span>
                        </button>

                        <div className={open === sub ? "dropdown open" : "dropdown"}>
                            <div className="dropdown-inner">

                                <button
                                    type="button"
                                    className="recents-link add-pdf-btn"
                                    onClick={() => setAddingPdfTo(sub)}
                                >
                                    ⊕ Add PDF
                                </button>

                                <div className="files-inner">
                                    {data[sub].map((f, idx) => (
                                        <Link
                                            to={`/pdf?title=${encodeURIComponent(f.title)}&file=${encodeURIComponent(f.link)}`}
                                            className="recents-link"
                                            key={idx}
                                        >
                                            {f.title}
                                        </Link>
                                    ))}
                                </div>

                            </div>
                        </div>

                    </div>
                ))}

            </div>
        </div>

    )

}
