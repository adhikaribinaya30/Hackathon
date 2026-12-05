
import { useState } from "react"
import "./Sidebar.css"

export function Sidebar(){

    const [open, setOpen] = useState(null)
    const [chapterOpen, setChapterOpen] = useState(null)


    let subjects = {

        Maths : {
            "Chapter 1: Introduction" : [
                "Exercise 1.1",
                "Exercise 1.2"
            ],

            "Chapter 2: Algebra" : [
                "Exercise 2.1",
                "Exercise 2.2"
            ]
        },

        Nepali : {
            "Chapter 1: मेरो देश" : [
                "Exercise 1",
                "Exercise 2"
            ],

            "Chapter 2: हाम्रो संस्कृति" : [
                "Exercise 1",
                "Exercise 2"
            ]
        }

    }


    function openSubject(name){

        if(open == name){
            setOpen(null)
        }

        else {
            setOpen(name)
        }

        setChapterOpen(null)

    }


    function openChapter(name){

        if(chapterOpen == name){
            setChapterOpen(null)
        }

        else{
            setChapterOpen(name)
        }

    }


    return(
        <>

        <div className="sidebar">

            <div className="sidebar-title">
                <h2>Notes</h2>
            </div>


            <div className="sidebar-files">

                {Object.keys(subjects).map((sub) => (

                    <div className="subject" key={sub}>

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

                                {Object.keys(subjects[sub]).map((chap) => (

                                    <div className="chapter" key={chap}>

                                        <button
                                            className="chapter-btn"
                                            onClick={() => openChapter(chap)}
                                        >

                                             {chap}

                                        </button>


                                        <div className={chapterOpen == chap ? "files open" : "files"}>

                                            <div className="files-inner">

                                                {subjects[sub][chap].map((f) => (

                                                    <a
                                                        href="#"
                                                        className="recents-link"
                                                        key={f}
                                                    >

                                                         {f}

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

        </>

    )

}
