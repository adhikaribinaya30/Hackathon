import "./Recents.css"

export function Recents(){
    return(
        <>
            <div className="home-recents">

                <div id ="recents">
                    <h2>Recents</h2>
                </div>
                <div id = "recents-files">
                    <a className = "recents-link" href="#"target="_blank">Maths Chapter 1</a><br/>
                    <a className = "recents-link" href="#" target="_blank">File 2</a><br/>
                    <a className = "recents-link" href="#" target="_blank">File 3</a><br/>
                </div>
  
            </div>
        </>
    )
}