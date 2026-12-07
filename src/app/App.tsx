import Navbar from '../components/layout/navbar.layout';
import Sidebar from '../components/layout/sidebar.layout';

export default function App() {
    return (
        <div className='flex'>
          <Sidebar />
          <Navbar className='flex-1' onToggleSidebar={()=> alert("show sidebar")}/>
        </div>
    )
}