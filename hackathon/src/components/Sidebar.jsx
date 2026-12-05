import { useState } from "react"
import { Link } from 'react-router'
import "./Sidebar.css"
import { subjects as data } from "../utils/data.js"

export function Sidebar(){

    const [open, setOpen] = useState(null)
    const [chapterOpen, setChapterOpen] = useState(null)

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
        if(chapterOpen == key){
            setChapterOpen(null)
        }

        else{
            setChapterOpen(key)
        }

    }


    return(
        <div className="sidebar">
            <div className="sidebar-title">
                <h2><Link to="/" className="sidebar-title-text">Notes</Link></h2>
            </div>
            <div className="sidebar-files">
                <div></div>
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
                                                    <a
                                                        href={f.link}
                                                        className="recents-link"
                                                        key={f.title}
                                                    >
                                                         {f.title}
                                                    </a>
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
