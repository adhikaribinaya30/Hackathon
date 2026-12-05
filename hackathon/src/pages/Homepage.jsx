import { Link } from 'react-router'
import { useState, useEffect } from 'react'

export function Homepage() {

    const [list, setList] = useState(["Make Dinner", "Wash Clothes"]);
    const [input, setInput] = useState("");

    function handleinp(e) {
        setInput(e.target.value);
    }

    function handleAdd(e) {
        if (input   .trim() === "") return;
        setList([...list, input]);
        setInput("")
    }

    return(
        <>
            <Link to="/page2"><h1> LIST </h1></Link>
            <ul>
                {list.map((item, index) => (
                    <li key={index}>{item}</li>  
                ))}
            </ul>
            <input value={input} onChange={handleinp} placeholder="Add task"></input>
            <button onClick = {handleAdd}>Add</button>
        </>
    )
}