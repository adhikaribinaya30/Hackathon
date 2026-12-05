import { Link } from 'react-router'
import "./Homepage.css"

export function Homepage() {

    return(
        <div className='dashboard-main'>
            <nav className='home-navbar'>
                <ul>
                    <li className='home-logo'>NoteMilau</li>
                    <li><Link to="/dashboard" className='home-start'>START</Link></li>
                </ul>
            </nav>

            <main className='home-main'>
                <div className='home-h1-grp home-text'>
                    <div>
                        <h1 className='home-h1 home-h1-1'>Notes Organized</h1>
                        <h1 className='home-h1 home-h1-2'>Efforlessly.</h1>
                    </div>
                    <p className='home-p'>Your thoughts, neatly organized and always within reach</p>
                </div>
                <img src="" alt="IMAGE" />
            </main>
        </div>
    )
}