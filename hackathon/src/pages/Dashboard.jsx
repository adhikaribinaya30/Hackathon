import { Sidebar } from '../components/Sidebar'
import { Mostvisited } from '../components/Mostvisited'
import { Recents } from '../components/Recents'
import './Dashboard.css'
import { Title } from '../components/title'

export function Dashboard() {
    return(
        <div className='dashboard-main'>
            <Sidebar />
            <div className='dashboard-files-area'>
                <Title />
                <Mostvisited />
                <Recents />
            </div>
            
        </div> 
    )
}