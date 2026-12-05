import "./Mostvisited.css"

export function Mostvisited(){
    return(
        <>
            <div className="home-mostvisited">

                <div id ="mostvisited">
                    <h2>Most Visited</h2>
                </div>
                <div id = "mostvisited-files">
                    <a className = "mostvisited-link" href="#"target="_blank">Maths Chapter 1</a><br/>
                    <a className = "mostvisited-link" href="#" target="_blank">File 2</a><br/>
                    <a className = "mostvisited-link" href="#" target="_blank">File 3</a><br/>
                </div>
  
            </div>
        </>
    )
}