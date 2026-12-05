import { useState } from "react"
import { Link } from 'react-router'
import "./Sidebar.css"
import { subjects as initialData } from "../utils/data.js"


export function Sidebar(){

    const [data, setData] = useState(initialData);
    const [open, setOpen] = useState(null);
    const [chapterOpen, setChapterOpen] = useState(null);

    const [isAdding, setIsAdding] = useState(false);
    const [newSubject, setNewSubject] = useState("");

    function openSubject(name){

        if(open == name){
            setOpen(null)
        }

        else {
            setOpen(name)
        }

        setChapterOpen(null)

    }


    function openChapter(subject, chapter){

        const key = `${subject}-${chapter}`;
        setChapterOpen(chapterOpen === key ? null : key);

    }

    function handleAddSubject(e){
        e.preventDefault();
        const trimmed = newSubject.trim();

        if (!trimmed || data[trimmed]) return;

        const updatedData = {
            ...data,
            [trimmed]: {}
        };

        setNewSubject("");
        setIsAdding(false);

        setData(updatedData);
        localStorage.setItem("data", JSON.stringify(updatedData));
    }

    return(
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
                        autoFocus
                    />
                    <div style={{ display: "flex", gap: "10px" }}>
                        <button type="submit" className="add-subject-submit-button">
                        Done
                        </button>
                        <button
                        type="button"
                        className="add-subject-submit-button"
                        style={{ backgroundColor: "#555" }}
                        onClick={() => setIsAdding(false)}
                        >
                        Cancel
                        </button>
                    </div>
                </form>
            )}


            <div className="sidebar-title">
                <h2><Link to="/" className="sidebar-title-text">Notes</Link></h2>
            </div>
            <div className="sidebar-files">
                <div className="subject-btn" onClick={() => setIsAdding(true)}> ⊕ Add Subject</div>
                {Object.keys(data).map((sub, index) => (
                    <div className="subject" key={index}>
                        <button
                            className="subject-btn"
                            onClick={() => openSubject(sub)}
                        >
                            {sub}
                            <span className={open == sub ? "arrow rotated" : "arrow"}>
                                ▼
                            </span>
                        </button>
                        <div className={open == sub ? "dropdown open" : "dropdown"}>
                            <div className="dropdown-inner">
                                {Object.keys(data[sub]).map((chap) => (
                                    <div className="chapter" key={chap}>
                                        <button
                                            className="chapter-btn"
                                            onClick={() => openChapter(sub, chap)}
                                        >
                                             {chap}
                                        </button>
                                        <div className={chapterOpen == `${sub}-${chap}` ? "files open" : "files"}>
                                            <div className="files-inner">
                                                {data[sub][chap].map((f) => (
                                                    <Link
                                                        to={`/pdf?title=${encodeURIComponent(f.title)}&file=${encodeURIComponent(f.link)}`}
                                                        className="recents-link"
                                                        key={f.link}
                                                    >
                                                        {f.title}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )

}
